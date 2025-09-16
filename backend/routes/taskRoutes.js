import express from "express";
import Task from "../models/Task.js";

const router = express.Router();

// Get all tasks for a user
 router.get('/', async (req, res) => {
    const tasks = await Task.find({ user: req.userId });
    res.json(tasks);
});

// Add a new task
router.post('/', async (req, res) => {
    const {title} = req.body;
    const task = await Task.create({ title, user: req.userId });
    res.json(task);
});

// Update a task
router.put('/:id', async (req, res) => {
    const task = await Task.findOneAndUpdate(
        { _id: req.params.id, user: req.userId },
        req.body,
        { new: true }
    );
    res.json(task);
});

// Delete a task
router.delete('/:id', async (req, res) => {
    await Task.findOneAndDelete({ _id: req.params.id, user: req.userId });
    res.json({ message: "Task deleted" });
});

export default router;