
import dotenv from "dotenv";
dotenv.config();
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";

import routes from "./routes/index.js";

const app = express();

app.use(cors({
    origin: process.env.FRONTEND_URL || "https://chat-app-gamma-eight-74.vercel.app",
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())

app.get("/", (req, res) => {
    return res.status(200).json({
        success: true,
        message: "Todo API is running successfully"
    });
});


app.use("/api", routes);


export default app;
