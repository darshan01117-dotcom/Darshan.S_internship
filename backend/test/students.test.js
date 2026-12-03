import assert from "node:assert/strict";
import { after, test } from "node:test";
import app from "../app.js";
import User from "../models/User.js";
import { createAuthToken } from "../services/authService.js";

const originalJwtSecret = process.env.JWT_SECRET;
process.env.JWT_SECRET = "test-only-random-secret-with-at-least-32-bytes";

after(() => {
    if (originalJwtSecret === undefined) {
        delete process.env.JWT_SECRET;
    } else {
        process.env.JWT_SECRET = originalJwtSecret;
    }
});

test("authenticated student endpoints support CRUD and image uploads", async (t) => {
    const studentUser = {
        id: "507f1f77bcf86cd799439011",
        name: "Test User",
        email: "test@example.com",
        role: "user"
    };
    t.mock.method(User, "findById", () => ({
        select: async () => studentUser
    }));

    const server = app.listen(0);
    t.after(() => new Promise((resolve) => server.close(resolve)));
    await new Promise((resolve) => server.once("listening", resolve));
    const baseUrl = `http://127.0.0.1:${server.address().port}/api/students`;
    const headers = { cookie: `auth_token=${createAuthToken(studentUser.id)}` };

    const unauthenticated = await fetch(baseUrl);
    assert.equal(unauthenticated.status, 401);

    const invalidStudent = await fetch(baseUrl, {
        method: "POST",
        headers: { ...headers, "content-type": "application/json" },
        body: JSON.stringify({ name: "Needs an age", age: 0 })
    });
    assert.equal(invalidStudent.status, 400);
    assert.equal((await fetch(`${baseUrl}/missing-id`, { headers })).status, 404);

    const unsupportedImageForm = new FormData();
    unsupportedImageForm.set("name", "Invalid Image");
    unsupportedImageForm.set("age", "20");
    unsupportedImageForm.append("image", new Blob(["not an image"], { type: "text/plain" }), "notes.txt");
    const unsupportedImage = await fetch(baseUrl, {
        method: "POST",
        headers,
        body: unsupportedImageForm
    });
    assert.equal(unsupportedImage.status, 400);

    const form = new FormData();
    form.set("name", "Taylor Student");
    form.set("email", "taylor@example.com");
    form.set("age", "20");
    form.append("image", new Blob(["image bytes"], { type: "image/png" }), "portrait.png");
    const createdResponse = await fetch(baseUrl, {
        method: "POST",
        headers,
        body: form
    });
    const created = await createdResponse.json();

    assert.equal(createdResponse.status, 201);
    assert.equal(created.name, "Taylor Student");
    assert.equal(created.role, "student");
    assert.match(created.image, /^data:image\/png;base64,/);

    const allResponse = await fetch(baseUrl, { headers });
    assert.equal((await allResponse.json()).length, 1);
    const oneResponse = await fetch(`${baseUrl}/${created.id}`, { headers });
    assert.equal((await oneResponse.json()).email, "taylor@example.com");

    const updateForm = new FormData();
    updateForm.set("name", "Taylor Updated");
    updateForm.set("email", "taylor@example.com");
    updateForm.set("age", "21");
    const updatedResponse = await fetch(`${baseUrl}/${created.id}`, {
        method: "PUT",
        headers,
        body: updateForm
    });
    const updated = await updatedResponse.json();
    assert.equal(updatedResponse.status, 200);
    assert.equal(updated.name, "Taylor Updated");
    assert.equal(updated.age, 21);
    assert.equal(updated.image, created.image);

    const deletedResponse = await fetch(`${baseUrl}/${created.id}`, {
        method: "DELETE",
        headers
    });
    assert.equal(deletedResponse.status, 200);
    assert.equal((await fetch(baseUrl, { headers })).status, 200);
    assert.deepEqual(await (await fetch(baseUrl, { headers })).json(), []);
});
