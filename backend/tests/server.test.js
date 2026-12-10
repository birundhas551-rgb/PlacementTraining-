import request from "supertest";
import app from "../server.js";

describe("Backend API Testing", () => {

    test("GET / should return 200 status", async () => {

        const response = await request(app).get("/");

        expect(response.statusCode).toBe(200);

    });

});