import {
  S3Client,
  PutObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import crypto from "crypto";
export const r2Configured = () =>
  !!(
    process.env.R2_ACCOUNT_ID &&
    process.env.R2_ACCESS_KEY_ID &&
    process.env.R2_SECRET_ACCESS_KEY &&
    process.env.R2_BUCKET &&
    process.env.R2_PUBLIC_URL
  );
const client = () =>
  new S3Client({
    region: "auto",
    endpoint: `https://${process.env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
    forcePathStyle: true,
    credentials: {
      accessKeyId: process.env.R2_ACCESS_KEY_ID,
      secretAccessKey: process.env.R2_SECRET_ACCESS_KEY,
    },
  });
export const publicBase = () =>
  (process.env.R2_PUBLIC_URL || "").replace(/\/$/, "");
// Hard limits enforced on the server: the signed URL is bound to the exact content-type AND content-length, so nothing bigger can be uploaded.
export const LIMITS = {
  image: {
    types: { "image/webp": "webp", "image/jpeg": "jpg", "image/png": "png" },
    max: 30 * 1024 * 1024,
  },
  video: {
    types: { "video/mp4": "mp4", "video/webm": "webm" },
    max: 100 * 1024 * 1024,
  },
};
export async function signPut(kind, type, size) {
  const L = LIMITS[kind];
  if (
    !L ||
    !L.types[type] ||
    !Number.isInteger(size) ||
    size <= 0 ||
    size > L.max
  )
    throw new Error("rejected");
  const d = new Date(),
    key = `vm/${d.getUTCFullYear()}-${String(d.getUTCMonth() + 1).padStart(2, "0")}/${crypto.randomBytes(12).toString("hex")}.${L.types[type]}`;
  const uploadUrl = await getSignedUrl(
    client(),
    new PutObjectCommand({
      Bucket: process.env.R2_BUCKET,
      Key: key,
      ContentType: type,
      ContentLength: size,
    }),
    {
      expiresIn: 900,
      signableHeaders: new Set(["content-type", "content-length"]),
    },
  );
  return { uploadUrl, publicUrl: `${publicBase()}/${key}`, key };
}
export async function deleteUrls(urls) {
  const base = publicBase() + "/",
    keys = urls
      .filter((u) => typeof u === "string" && u.startsWith(base))
      .map((u) => u.slice(base.length))
      .filter((k) => /^vm\/[\w\-./]+$/.test(k) && !k.includes(".."));
  for (const k of keys)
    await client().send(
      new DeleteObjectCommand({ Bucket: process.env.R2_BUCKET, Key: k }),
    );
  return keys.length;
}
