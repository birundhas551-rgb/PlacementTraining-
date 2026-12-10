
import request from "supertest";
import app from "../server.js";

describe("Task API", () => {

    let taskId;
    const taskTitle = "Jest Test Task";

    test("should create a new task", async () => {
        const response = await request(app)
            .post("/api/tasks/post")
            .send({
                title: taskTitle,
                status: "Pending",
                clg: "Sri Eshwar College"
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.message).toBe(
            "Task created successfully"
        );

        expect(response.body.task.title).toBe(taskTitle);

        taskId = response.body.task.id;
    });

    test("should reject task without title", async () => {
        const response = await request(app)
            .post("/api/tasks/post")
            .send({
                status: "Pending"
            });

        expect(response.statusCode).toBe(400);
        expect(response.body.message).toBe(
            "Title is required"
        );
    });

    test("should fetch all tasks", async () => {
        const response = await request(app)
            .get("/api/tasks");

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body.tasks)).toBe(true);
    });

    test("should fetch task by ID", async () => {
        const response = await request(app)
            .get(`/api/tasks/${taskId}`);

        expect(response.statusCode).toBe(200);
        expect(response.body.task.title).toBe(taskTitle);
    });

    test("should update task", async () => {
        const response = await request(app)
            .put(`/api/tasks/${taskId}`)
            .send({
                title: "Updated Jest Task",
                status: "Completed"
            });

        expect(response.statusCode).toBe(200);
        expect(response.body.task.title).toBe(
            "Updated Jest Task"
        );
        expect(response.body.task.status).toBe("Completed");
    });

    test("should delete task", async () => {
        const response = await request(app)
            .delete("/api/tasks/Updated%20Jest%20Task");

        expect(response.statusCode).toBe(200);
        expect(response.body.message).toBe(
            "Task deleted successfully"
        );
    });

    test("should return 404 for unavailable task", async () => {
        const response = await request(app)
            .get("/api/tasks/999999999");

        expect(response.statusCode).toBe(404);
        expect(response.body.message).toBe("Task not found");
    });

});
