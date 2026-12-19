const request = require("supertest");
const app = require("../src/app");

describe("DevTrack Project API", () => {
  test("GET /api/projects should reject unauthenticated requests", async () => {
    const response = await request(app).get("/api/projects");

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
  });
});