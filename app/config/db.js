import mongodb from "mongodb";
import dotenv from "dotenv";

dotenv.config();

const uri = process.env.DB_URI;

const client = new mongodb.MongoClient(uri);

async function connect() {
  await client.connect();
}

connect()
  .then(() => {
    console.log("Connected to MongoDB");
  })
  .catch((err) => {
    console.error("Failed to connect to MongoDB", err);
  });

export default client;
