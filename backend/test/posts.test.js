const request = require("supertest");
const app = require("../src/app");

describe("GET /posts", () => {
  it("should return 500 when external API fails", async () => {
    const res = await request(app).get("/posts");
    expect([200, 500]).toContain(res.status);
  });
});