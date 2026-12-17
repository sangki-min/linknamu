import { getDb } from "@/lib/mongodb";

type ClickDoc = { _id: string; count: number; updatedAt: Date };

async function collection() {
  const db = await getDb();
  return db.collection<ClickDoc>("clicks");
}

export async function incrementClick(linkId: string) {
  const col = await collection();
  await col.updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );
}

export async function getClickCounts(): Promise<Record<string, number>> {
  const col = await collection();
  const docs = await col.find().toArray();
  return Object.fromEntries(docs.map((doc) => [doc._id, doc.count]));
}
