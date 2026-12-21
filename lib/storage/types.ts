export type UploadInput = {
  key: string;
  body: Buffer | Uint8Array | Blob | string;
  contentType?: string;
};

export type StoredObject = {
  key: string;
  contentType?: string;
};

export interface StorageProvider {
  upload: (input: UploadInput) => Promise<StoredObject>;
  getUrl: (key: string) => Promise<string>;
  delete: (key: string) => Promise<void>;
}
