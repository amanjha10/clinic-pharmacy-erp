import { z } from "zod";

const schema = {
  MONGODB_URI: z.string().startsWith("mongodb"),
  STORAGE_PROVIDER: z.enum(["s3"]).default("s3"),
  AWS_REGION: z.string(),
  AWS_S3_BUCKET: z.string(),
  AUTH0_DOMAIN: z.string().optional(),
  AUTH0_CLIENT_ID: z.string().optional(),
  AUTH0_CLIENT_SECRET: z.string().optional(),
  AUTH0_SECRET: z.string().optional(),
};

type Schema = typeof schema;

const raw: Record<keyof Schema, string | undefined> = {
  MONGODB_URI: process.env.MONGODB_URI,
  STORAGE_PROVIDER: process.env.STORAGE_PROVIDER,
  AWS_REGION: process.env.AWS_REGION,
  AWS_S3_BUCKET: process.env.AWS_S3_BUCKET,
  AUTH0_DOMAIN: process.env.AUTH0_DOMAIN,
  AUTH0_CLIENT_ID: process.env.AUTH0_CLIENT_ID,
  AUTH0_CLIENT_SECRET: process.env.AUTH0_CLIENT_SECRET,
  AUTH0_SECRET: process.env.AUTH0_SECRET,
};

export const getEnv = <K extends keyof Schema>(key: K): z.output<Schema[K]> => {
  if (typeof window !== "undefined" && !key.startsWith("NEXT_PUBLIC_")) {
    throw new Error(`${key} is server-only and cannot be read in the browser`);
  }

  const result = schema[key].safeParse(raw[key] || undefined);

  if (!result.success) {
    throw new Error(
      `Invalid environment variable ${key}: ${z.prettifyError(result.error)}`,
    );
  }

  return result.data as z.output<Schema[K]>;
};
