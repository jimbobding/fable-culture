import type { REReligionId } from "./types";

export type REArtefactStatus =
  | "pending"
  | "approved"
  | "rejected";

export type REArtefact = {
  id: string;
  religionId: REReligionId;
  title: string;
  description: string;
  sources?: string;
  question?: string;
  imageUrl: string;
};

export type REArtefactSubmission = Omit<
  REArtefact,
  "imageUrl"
> & {
  storagePath: string;
  status: REArtefactStatus;
};
