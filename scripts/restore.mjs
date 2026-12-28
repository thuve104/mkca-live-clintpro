// Restores the mkca database from scripts/restore-data.json.
//
//   node scripts/restore.mjs            shows what would happen, writes nothing
//   node scripts/restore.mjs --apply    writes the data
//
// It never deletes or updates anything: a collection that already has records is skipped.
// The connection string comes from MONGODB_URI, or from .env.local.
import fs from "node:fs";
import { MongoClient } from "mongodb";

const DB_NAME = "mkca"; // same name as lib/mongodb.ts
const apply = process.argv.includes("--apply");

function connectionString() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  const file = new URL("../.env.local", import.meta.url);
  if (fs.existsSync(file)) {
    const line = fs.readFileSync(file, "utf8").match(/^\s*MONGODB_URI\s*=\s*(.+?)\s*$/m);
    if (line) return line[1].replace(/^(["'])(.*)\1$/, "$2");
  }
  throw new Error("MONGODB_URI is not set. Add it to .env.local first.");
}

async function restore() {
  const data = JSON.parse(fs.readFileSync(new URL("./restore-data.json", import.meta.url), "utf8"));
  const uri = connectionString();
  const client = await MongoClient.connect(uri, { serverSelectionTimeoutMS: 8000 });

  try {
    const db = client.db(DB_NAME);
    console.log(`Server: ${uri.replace(/^.*@|^mongodb(\+srv)?:\/\//, "").split(/[/?]/)[0]}  Database: ${DB_NAME}`);
    console.log(apply ? "Mode: APPLY\n" : "Mode: dry run (nothing is written)\n");

    for (const [name, records] of Object.entries(data)) {
      const collection = db.collection(name);
      const existing = await collection.countDocuments();
      if (existing > 0) {
        console.log(`${name}: skipped, already has ${existing} records`);
      } else if (!apply) {
        console.log(`${name}: would add ${records.length} records`);
      } else {
        await collection.insertMany(records);
        const count = await collection.countDocuments();
        if (count !== records.length) throw new Error(`${name}: expected ${records.length} records, found ${count}`);
        console.log(`${name}: added ${count} records`);
      }
    }
    console.log(`submissions: ${await db.collection("submissions").countDocuments()} records (not touched)`);
  } finally {
    await client.close();
  }
}

restore().catch((error) => {
  console.error("Restore failed:", error.message);
  process.exitCode = 1;
});
