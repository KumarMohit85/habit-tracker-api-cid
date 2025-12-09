const request = require('supertest');
const app = require('../src/index');

describe("Habits API", () => {
    it("should create a habit", async () => {
        const res = await request(app).post("/api/habits").send({ name: "Read a book" });
        expect(res.statusCode).toBe(201);
        expect(res.body.name).toBe("Read a book");
        expect(res.body).toHaveProperty("id");
    });

    it("should list all habits", async () => {
        const res = await request(app).get("/api/habits");
        expect(res.statusCode).toBe(200);
        expect(res.body).toHaveLength(1);
        expect(res.body[0].name).toBe("Read a book");
        expect(Array.isArray(res.body)).toBe(true);
    });

});