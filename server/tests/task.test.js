const request = require("supertest");
const app = require("../src/app");

describe("DevTrack Task API", () => {
  test("GET /api/projects/:projectId/tasks should reject unauthenticated requests", async () => {
    const response = await request(app).get(
      "/api/projects/507f1f77bcf86cd799439011/tasks"
    );

    expect(response.statusCode).toBe(401);
    expect(response.body.success).toBe(false);
  });
});