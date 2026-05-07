import mongoose, { Document, Schema, model } from "mongoose";

export interface LocationDocument {
  country: string;
  region: string;
  coordinates: {
    lat: number;
    lng: number;
  };
}

export interface TrailDocument extends Document {
  name: string;
  description?: string;
  difficulty: "Easy" | "Moderate" | "Hard" | "Expert";
  distanceKm: number;
  elevationGainM?: number;
  durationMinutes: number;
  location: LocationDocument;
  tags: string[];
  createdAt: Date;
}

const LocationSchema = new Schema<LocationDocument>(
  {
    country: {
      type: String,
      required: true
    },

    region: {
      type: String,
      required: true
    },

    coordinates: {
      lat: {
        type: Number,
        min: -90,
        max: 90,
        required: true
      },

      lng: {
        type: Number,
        min: -180,
        max: 180,
        required: true
      }
    }
  },
  {
    _id: false
  }
);

const TrailSchema = new Schema<TrailDocument>({
  name: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },

  description: {
    type: String,
    maxlength: 500
  },

  difficulty: {
    type: String,
    enum: ["Easy", "Moderate", "Hard", "Expert"],
    required: true
  },

  distanceKm: {
    type: Number,
    required: true,
    min: 0
  },

  elevationGainM: {
    type: Number,
    min: 0,
    default: 0
  },

  durationMinutes: {
    type: Number,
    required: true,
    min: 1
  },

  location: {
    type: LocationSchema,
    required: true
  },

  tags: {
    type: [String],
    default: []
  },

  createdAt: {
    type: Date,
    default: Date.now,
    immutable: true
  }
});

export const Trail = model<TrailDocument>("Trail", TrailSchema, "trails");