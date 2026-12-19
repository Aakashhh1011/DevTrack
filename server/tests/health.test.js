
const request = require("supertest");
const app = require("../src/app");

describe("DevTrack Health API", () => {
  test("GET /api/projects/:projectId/tasks should reject unauthenticated requests", async () => {
  const response = await request(app).get(
    "/api/projects/507f1f77bcf86cd799439011/tasks"
  );

  expect(response.statusCode).toBe(401);
  expect(response.body.success).toBe(false);
});
  test("GET /api/projects should reject unauthenticated requests", async () => {
  const response = await request(app).get("/api/projects");

  expect(response.statusCode).toBe(401);
  expect(response.body.success).toBe(false);
});
  test("GET /api/auth/me should reject unauthenticated requests", async () => {
  const response = await request(app).get("/api/auth/me");

  expect(response.statusCode).toBe(401);
  expect(response.body.success).toBe(false);
});  
  test("GET /api/health should return 200", async () => {
    const response = await request(app)
      .get("/api/health");

    expect(response.statusCode).toBe(200);

    expect(response.body).toEqual({
      success: true,
      message: "DevTrack API is running successfully!"
    });
  });
});
