import express from "express";
import mongoose from "mongoose";
import passport from "passport";

import { initializePassport } from "./config/passport.config.js";
import usersRouter from "./routes/users.router.js";
import sessionsRouter from "./routes/sessions.router.js";

const app = express();

app.use(express.json());

mongoose.connect(process.env.MONGO_URL)
    .then(() => console.log("Mongo connected"))
    .catch(err => console.log("Mongo error:", err));

initializePassport();
app.use(passport.initialize());

app.use("/api/users", usersRouter);
app.use("/api/sessions", sessionsRouter);

app.get("/", (req, res) => {
    res.send("Servidor funcionando");
});

export default app;
