import { model, Schema } from "mongoose";

const DOCUMENT_NAME = "Course";
const COLLECTION_NAME = "courses";

const courseSchema = new Schema(
  {
    title: {
      type: Schema.Types.String,
      required: true,
    },
    description: {
      type: Schema.Types.String,
      required: true,
    },
    level: {
      type: Schema.Types.String,
      required: false,
    },
    lessons: {
      type: [
        {
          type: Schema.Types.ObjectId,
          ref: "Lesson",
        },
      ],
      default: [],
    },
  },
  {
    timestamps: true,
  },
);

export default model(DOCUMENT_NAME, courseSchema, COLLECTION_NAME);
