import mongoose from "mongoose";
import { Readable } from "stream";
import { pipeline } from "stream/promises";

// Uploaded PDFs live in MongoDB (GridFS) because serverless disks are temporary.
const bucket = () =>
  new mongoose.mongo.GridFSBucket(mongoose.connection.db, {
    bucketName: "studyMaterials"
  });

export async function saveFile(fileName, buffer) {
  const upload = bucket().openUploadStream(fileName);
  await pipeline(Readable.from([buffer]), upload);
}

export async function findFile(fileName) {
  const [file] = await bucket().find({ filename: fileName }).limit(1).toArray();
  return file || null;
}

export const openFile = (file) => bucket().openDownloadStream(file._id);

export async function deleteFile(fileName) {
  const file = await findFile(fileName);
  if (file) await bucket().delete(file._id);
}
