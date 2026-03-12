import { Router } from "express";
import passport from "passport";
import { authorize } from "../middlewares/authorization.middleware.js";

import { getUsers, createUser, getUserByEmail, deleteUser } from "../services/user.service.js";
import { createHash } from "../utils/hash.js";

const router = Router();

router.post("/", async (req, res) => {

    try {

        const { first_name, last_name, email, age, password } = req.body;

        const exists = await getUserByEmail(email);

        if (exists) {
            return res.status(400).json({
                error: "User already exists"
            });
        }

        const newUser = await createUser({
            first_name,
            last_name,
            email,
            age,
            password: createHash(password)
        });

        res.status(201).json(newUser);

    } catch (error) {

        res.status(500).json({
            error: "Server error"
        });

    }

});


router.get(
    "/",
    passport.authenticate("jwt", { session: false }),
    authorize("admin"),
    async (req, res) => {

        try {

            const users = await getUsers();

            res.json(users);

        } catch (error) {

            res.status(500).json({
                error: "Server error"
            });

        }

    }
);

router.delete(
    "/:uid",
    passport.authenticate("jwt", { session: false }),
    authorize("admin"),
    async (req, res) => {

        try {

            const { uid } = req.params;

            await deleteUser(uid);

            res.json({
                message: "User deleted"
            });

        } catch (error) {

            res.status(500).json({
                error: "Server error"
            });

        }

    }
);

export default router;