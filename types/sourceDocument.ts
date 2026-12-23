// A document in the library, as returned by GET /documents.
export type SourceDocument = {
  id?: number; // only present for the visitor's own uploads
  title: string;
  issuer: string | null;
  source_url: string | null;
  published: string | null;
  chunks: number;
  uploaded: boolean;
  expires_at: string | null;
};
