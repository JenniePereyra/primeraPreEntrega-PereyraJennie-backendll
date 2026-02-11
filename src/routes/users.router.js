import { Router } from "express";
import { User } from "../models/User.js";
import { createHash } from "../utils/hash.js";

const router = Router();

router.post("/", async (req, res) => {
    try {
        const { first_name, last_name, email, age, password } = req.body;

        const exists = await User.findOne({ email });
        if (exists) {
            return res.status(400).json({ error: "User already exists" });
        }

        const newUser = await User.create({
            first_name,
            last_name,
            email,
            age,
            password: createHash(password)
        });

        res.status(201).json(newUser);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

router.get("/", async (req, res) => {
    try {
        const users = await User.find();
        res.json(users);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

router.get("/:uid", async (req, res) => {
    try {
        const user = await User.findById(req.params.uid);
        if (!user) {
            return res.status(404).json({ error: "User not found" });
        }
        res.json(user);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

router.put("/:uid", async (req, res) => {
    try {
        const updatedUser = await User.findByIdAndUpdate(
            req.params.uid,
            req.body,
            { new: true }
        );

        if (!updatedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

router.delete("/:uid", async (req, res) => {
    try {
        const deletedUser = await User.findByIdAndDelete(req.params.uid);

        if (!deletedUser) {
            return res.status(404).json({ error: "User not found" });
        }

        res.json({ message: "User deleted" });
    } catch (error) {
        res.status(500).json({ error: "Server error" });
    }
});

export default router;
