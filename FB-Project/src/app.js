import express, { urlencoded } from "express";
import cookieParser from "cookie-parser";

import cors from "cors";

const app = express();
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
  }),
);
// app.use(express.json({ limit: "16kb" }));
app.use(urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));
app.use(cookieParser());

// This middleware tells your Express app to:----
//1- Accept JSON data from client requests
//2- Convert JSON into JavaScript objects
//3- Limit request body size to 16mb

// Without express.json():req.body would be: undefined
app.use(express.json({ limit: "16mb" }));

import userRouter from "./routes/user.routes.js";

// //routes declaration
app.use("/api/v1/users", userRouter);
export { app };
