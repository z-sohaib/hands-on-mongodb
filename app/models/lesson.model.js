import { model, Schema } from "mongoose";

const DOCUMENT_NAME = "Lesson";
const COLLECTION_NAME = "lessons";

const lessonSchema = new Schema(
  {
    title: {
      type: Schema.Types.String,
      required: true,
    },
    description: {
      type: Schema.Types.String,
      required: true,
    },
  },
  {
    timestamps: true,
  },
);

export default model(DOCUMENT_NAME, lessonSchema, COLLECTION_NAME);
