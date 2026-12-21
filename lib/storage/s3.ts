import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

import type { StorageProvider, StoredObject, UploadInput } from "./types";

const getRequiredEnv = (name: string) => {
  const value = process.env[name];

  if (!value) {
    throw new Error(`Please define the ${name} environment variable`);
  }

  return value;
};

export const createS3Storage = (): StorageProvider => {
  const bucket = getRequiredEnv("AWS_S3_BUCKET");
  const region = getRequiredEnv("AWS_REGION");
  const client = new S3Client({ region });

  return {
    upload: async ({
      key,
      body,
      contentType,
    }: UploadInput): Promise<StoredObject> => {
      await client.send(
        new PutObjectCommand({
          Bucket: bucket,
          Key: key,
          Body: body,
          ContentType: contentType,
        }),
      );

      return { key, contentType };
    },
    getUrl: async (key: string) => {
      return getSignedUrl(
        client,
        new GetObjectCommand({
          Bucket: bucket,
          Key: key,
        }),
        { expiresIn: 60 * 15 },
      );
    },
    delete: async (key: string) => {
      await client.send(
        new DeleteObjectCommand({
          Bucket: bucket,
          Key: key,
        }),
      );
    },
  };
};
