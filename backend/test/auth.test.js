import assert from "node:assert/strict";
import { after, test } from "node:test";
import app from "../app.js";
import User, { hashPasswordBeforeSave } from "../models/User.js";
import { hashPassword, verifyPassword } from "../services/passwordService.js";

const password = "correct horse battery staple";
const user = {
    id: "507f1f77bcf86cd799439011",
    name: "Test User",
    email: "test@example.com",
    role: "user"
};
const originalJwtSecret = process.env.JWT_SECRET;
process.env.JWT_SECRET = "test-only-random-secret-with-at-least-32-bytes";

after(() => {
    if (originalJwtSecret === undefined) {
        delete process.env.JWT_SECRET;
    } else {
        process.env.JWT_SECRET = originalJwtSecret;
    }
});

test("passwords are hashed and can only be verified with the matching password", async () => {
    const passwordHash = await hashPassword(password);

    assert.notEqual(passwordHash, password);
    assert.equal(await verifyPassword(password, passwordHash), true);
    assert.equal(await verifyPassword("incorrect password", passwordHash), false);
});

test("the user save hook hashes a new password", async () => {
    const candidate = new User({
        name: "Test User",
        email: "test@example.com",
        password
    });

    await hashPasswordBeforeSave.call(candidate);

    assert.notEqual(candidate.password, password);
    assert.equal(await verifyPassword(password, candidate.password), true);
});

test("auth endpoints register safely, issue and clear cookie sessions, and enforce roles", async (t) => {
    const server = app.listen(0);
    t.after(() => new Promise((resolve) => server.close(resolve)));
    await new Promise((resolve) => server.once("listening", resolve));
    const baseUrl = `http://127.0.0.1:${server.address().port}`;

    let registrationInput;
    t.mock.method(User, "create", async (input) => {
        registrationInput = input;
        return { ...user, ...input, role: "user" };
    });

    const registration = await fetch(`${baseUrl}/api/auth/register`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
            name: user.name,
            email: user.email,
            password,
            role: "admin"
        })
    });
    const registrationBody = await registration.json();

    assert.equal(registration.status, 201);
    assert.equal(registrationInput.role, undefined);
    assert.equal(registrationBody.user.role, "user");
    assert.equal("password" in registrationBody.user, false);

    const passwordHash = await hashPassword(password);
    const credentialUser = { ...user, password: passwordHash };
    t.mock.method(User, "findOne", () => ({
        select: async () => credentialUser
    }));
    t.mock.method(User, "findById", () => ({
        select: async () => user
    }));

    const login = await fetch(`${baseUrl}/api/auth/login`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ email: user.email, password })
    });
    const loginBody = await login.json();
    const setCookie = login.headers.get("set-cookie") || "";

    assert.equal(login.status, 200);
    assert.equal(loginBody.user.id, user.id);
    assert.match(setCookie, /HttpOnly/i);
    assert.match(setCookie, /SameSite=Lax/i);
    const cookie = setCookie.split(";")[0];

    const currentUser = await fetch(`${baseUrl}/api/auth/me`, {
        headers: { cookie }
    });
    assert.equal(currentUser.status, 200);

    const deniedAdminRequest = await fetch(`${baseUrl}/api/admin`, {
        headers: { cookie }
    });
    assert.equal(deniedAdminRequest.status, 403);

    const aiHealth = await fetch(`${baseUrl}/api/ai/health`);
    assert.equal(aiHealth.status, 200);

    const unauthenticatedSummary = await fetch(`${baseUrl}/api/ai/summarize`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ text: "A brief test." })
    });
    assert.equal(unauthenticatedSummary.status, 401);

    user.role = "admin";
    const allowedAdminRequest = await fetch(`${baseUrl}/api/admin`, {
        headers: { cookie }
    });
    assert.equal(allowedAdminRequest.status, 200);
    user.role = "user";

    const logout = await fetch(`${baseUrl}/api/auth/logout`, { method: "POST" });
    assert.equal(logout.status, 200);
    assert.match(logout.headers.get("set-cookie") || "", /auth_token=;/i);
});
