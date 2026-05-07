import express from "express";
import { trailRouter } from "./routers/trail.js";


export const app = express();
app.use(express.json());
app.set("json spaces", 2);
app.use(trailRouter);