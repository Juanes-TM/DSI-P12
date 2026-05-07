import { describe, test, beforeEach, beforeAll, expect, afterAll, vi } from "vitest";
import mongoose from "mongoose";
import request from "supertest";
import { app } from "../src/app";
import { connectDB } from "../src/db/mongoose";
import { Trail } from "../src/models/trail";

const validTrail = {
  name: "Ruta 2",
  description: "Picos de Europa.",
  difficulty: "Moderate",
  distanceKm: 12,
  elevationGainM: 600,
  durationMinutes: 240,
  location: {
    country: "Spain",
    region: "reg",
    city: "city",
    coordinates: {
        lat: 90,
        lng: 90
    }
  },
  tags: ["mountain", "scenic", "popular"]
}

beforeAll(async () => {
  await connectDB();
});

beforeEach(async () => {
  await Trail.deleteMany();
});

afterAll(async () => {
  await Trail.deleteMany();
});

describe("POST /trail", () => {

  test("Crea correctamente una ruta", async () => {
    const response = await request(app)
      .post("/trail")
      .send(validTrail)
      .expect(201);
    expect(response.body.name).toBe("Ruta 1");
    const ruta = await Trail.findById(response.body._id);
    expect(ruta).not.toBeNull();
  });
});

