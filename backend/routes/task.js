
import express from "express";

const router = express.Router();

let tasks = [];

// GET all tasks
router.get("/", (req, res) => {
    res.status(200).json({
        message: "Tasks fetched successfully",
        tasks
    });
});

// GET task by ID
router.get("/:id", (req, res) => {
    const task = tasks.find(
        (t) => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json({ task });
});

// POST create task
router.post("/post", (req, res) => {
    const { title, status, clg } = req.body;

    if (!title || typeof title !== "string" || !title.trim()) {
        return res.status(400).json({
            message: "Title is required"
        });
    }

    const newTask = {
        id: Date.now(),
        title: title.trim(),
        status: status || "Pending",
        clg: clg || ""
    };

    tasks.push(newTask);

    res.status(201).json({
        message: "Task created successfully",
        task: newTask
    });
});

// PUT update task
router.put("/:id", (req, res) => {
    const task = tasks.find(
        (t) => t.id === Number(req.params.id)
    );

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    const { title, status, clg } = req.body;

    if (title !== undefined) task.title = title;
    if (status !== undefined) task.status = status;
    if (clg !== undefined) task.clg = clg;

    res.status(200).json({
        message: "Task updated successfully",
        task
    });
});

// DELETE task by title
router.delete("/:title", (req, res) => {
    const index = tasks.findIndex(
        (t) => t.title === req.params.title
    );

    if (index === -1) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    tasks.splice(index, 1);

    res.status(200).json({
        message: "Task deleted successfully"
    });
});

export default router;
