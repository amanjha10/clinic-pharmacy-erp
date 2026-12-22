import { getEnv } from "@/lib/env";

import { createS3Storage } from "./s3";
import type { StorageProvider } from "./types";

export type { StorageProvider, StoredObject, UploadInput } from "./types";

export const getStorage = (): StorageProvider => {
  const provider = getEnv("STORAGE_PROVIDER");

  switch (provider) {
    case "s3":
      return createS3Storage();
    default:
      throw new Error(`Unsupported storage provider: ${provider}`);
  }
};
