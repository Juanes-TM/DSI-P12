import express from "express";
import mongoose from "mongoose";
import { Trail } from "../models/trail.js";
import { createTrail, getTrails, getTrailById, updateTrailById, deleteTrailById } from "../functions/trailFunctions.js";

export const trailRouter = express.Router();

trailRouter.post("/trail", createTrail);
trailRouter.get("/trail", getTrails);
trailRouter.get("/trail:id", getTrailById);
trailRouter.patch("/trail:id", updateTrailById);
trailRouter.delete("/trail:id", deleteTrailById);