import mongoose from "mongoose";

//1 - you need to create a schema
//2 - you would create a model based off of that schema

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true, //createdAt, updatedAt
  }
);

const note = mongoose.model("note", noteSchema);

export default note;
