const request = require("supertest");
const app = require("../src/app");

describe("DevTrack Authentication API", () => {
  test("GET /api/auth/me should reject unauthenticated requests", async () => {
    const response = await request(app).get("/api/auth/me");

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
  });
});