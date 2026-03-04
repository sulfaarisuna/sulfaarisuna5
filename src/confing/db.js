import { MongoClient } from "mongodb";

const url = process.env.DB_URL;
const client = new MongoClient(url)

const dbName = "myProject";

async function getDb() {
  return client.db(dbName); 
}

export { getDb };