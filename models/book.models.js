import express from "express";
import mongoose from "mongoose";
const bookSchema = new mongoose.Schema({
  title: {
    required: true,
    type: String,
  },
  // many to many relation
  author: [
    {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Author",
      required: true,
    },
  ],
  price: {
    required: true,
    type: Number,
  },
  genre: {
    required: true,
    type: String,
  },
  publisher: { required: true, type: String },
});

export default mongoose.model("Book", bookSchema);
