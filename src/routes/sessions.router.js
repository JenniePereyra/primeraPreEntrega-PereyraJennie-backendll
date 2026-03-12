import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";

import { getUserByEmail } from "../services/user.service.js";
import { isValidPassword, createHash } from "../utils/hash.js";
import { sendRecoveryEmail } from "../services/mail.service.js";
import UserDTO from "../dto/UserDTO.js";
import User from "../models/User.js";

const router = Router();


router.post("/login", async (req, res) => {

    try {

        const { email, password } = req.body;

        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(400).json({
                error: "User not found"
            });
        }

        if (!isValidPassword(user, password)) {
            return res.status(401).json({
                error: "Invalid credentials"
            });
        }

        const token = jwt.sign(
            {
                id: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        res.json({ token });

    } catch (error) {

        res.status(500).json({
            error: "Server error"
        });

    }

});


router.get(
    "/current",
    passport.authenticate("jwt", { session: false }),
    (req, res) => {

        const user = new UserDTO(req.user);

        res.json(user);

    }
);


router.post("/forgot-password", async (req, res) => {

    try {

        const { email } = req.body;

        const user = await getUserByEmail(email);

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        await sendRecoveryEmail(email, token);

        res.json({
            message: "Recovery email sent"
        });

    } catch (error) {

        res.status(500).json({
            error: "Server error"
        });

    }

});


router.post("/reset-password", async (req, res) => {

    try {

        const { token, newPassword } = req.body;

        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        const user = await User.findById(decoded.id);

        if (!user) {
            return res.status(404).json({
                error: "User not found"
            });
        }

        if (isValidPassword(user, newPassword)) {
            return res.status(400).json({
                error: "New password must be different from the old one"
            });
        }

        user.password = createHash(newPassword);

        await user.save();

        res.json({
            message: "Password updated"
        });

    } catch (error) {

        res.status(400).json({
            error: "Invalid or expired token"
        });

    }

});


export default router;