export const COOKIE_NAME = "auth_token";
export const TOKEN_TTL = "1d";
export const COOKIE_MAX_AGE = 24 * 60 * 60 * 1000;

export function getCookieOptions() {
    const secure = process.env.NODE_ENV === "production";

    return {
        httpOnly: true,
        secure,
        sameSite: "lax",
        path: "/"
    };
}
