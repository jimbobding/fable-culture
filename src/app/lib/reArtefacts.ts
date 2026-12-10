import {
  collection,
  doc,
  setDoc,
  getDoc,
  deleteDoc,
  updateDoc,
  writeBatch,
  serverTimestamp,
  onSnapshot,
  query,
  where,
} from "firebase/firestore";

import {
  ref,
  uploadBytes,
  getBlob,
  getDownloadURL,
  deleteObject,
} from "firebase/storage";

import { db, storage } from "@/firebaseConfig";

import type {
  REArtefact,
  REArtefactSubmission,
} from "@/components/shared/re/artefactTypes";

import type {
  REArtefactFormValues,
} from "@/components/shared/re/REArtefactSubmissionForm";

export async function submitREArtefact(
  values: REArtefactFormValues,
): Promise<void> {
  const title = values.title.trim();
  const description = values.description.trim();
  const sources = values.sources.trim();
  const question = values.question.trim();

  if (!sources || sources.length > 2000 || question.length > 500) {
    throw new Error("Invalid research sources or question.");
  }

  if (!title || title.length > 100) {
    throw new Error("Please enter a valid artefact name.");
  }

  if (!description || description.length > 1000) {
    throw new Error("Please enter a valid description.");
  }

  const allowedTypes = [
    "image/jpeg",
    "image/png",
    "image/webp",
  ];

  if (
    !allowedTypes.includes(values.file.type) ||
    values.file.size === 0 ||
    values.file.size > 15 * 1024 * 1024
  ) {
    throw new Error("Please select a valid image under 15 MB.");
  }

  const submissionRef = doc(
    collection(db, "reArtefactSubmissions"),
  );

  const storagePath =
    `re-artefacts/pending/${submissionRef.id}`;

  const imageRef = ref(storage, storagePath);

  await uploadBytes(imageRef, values.file, {
    contentType: values.file.type,
  });

  await setDoc(submissionRef, {
    religionId: values.religionId,
    title,
    description,
    sources,
    question,
    storagePath,
    status: "pending",
    submittedAt: serverTimestamp(),
  });
}

export function subscribeToREArtefacts(
  onData: (artefacts: REArtefact[]) => void,
  onError: (error: Error) => void,
): () => void {
  return onSnapshot(
    collection(db, "reArtefacts"),
    (snapshot) => {
      const artefacts = snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id,
      })) as REArtefact[];

      onData(artefacts);
    },
    onError,
  );
}

export function subscribeToPendingREArtefacts(
  onData: (artefacts: REArtefactSubmission[]) => void,
  onError: (error: Error) => void,
): () => void {
  const pendingQuery = query(
    collection(db, "reArtefactSubmissions"),
    where("status", "==", "pending"),
  );

  return onSnapshot(
    pendingQuery,
    (snapshot) => {
      const artefacts = snapshot.docs.map((document) => ({
        ...document.data(),
        id: document.id,
      })) as REArtefactSubmission[];

      onData(artefacts);
    },
    onError,
  );
}

export async function getREArtefactImage(
  artefactId: string,
): Promise<Blob> {
  if (!/^[a-zA-Z0-9]{20}$/.test(artefactId)) {
    throw new Error("Invalid artefact ID.");
  }

  const imageRef = ref(
    storage,
    `re-artefacts/pending/${artefactId}`,
  );

  return getBlob(imageRef, 15 * 1024 * 1024);
}

async function cleanREArtefactImage(
  blob: Blob,
): Promise<Blob> {
  const bitmap = await createImageBitmap(blob);

  try {
    const scale = Math.min(
      1,
      1600 / Math.max(bitmap.width, bitmap.height),
    );

    const canvas = document.createElement("canvas");

    canvas.width = Math.max(
      1,
      Math.round(bitmap.width * scale),
    );

    canvas.height = Math.max(
      1,
      Math.round(bitmap.height * scale),
    );

    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to process photograph.");
    }

    context.fillStyle = "#FFFFFF";
    context.fillRect(0, 0, canvas.width, canvas.height);

    context.drawImage(
      bitmap,
      0,
      0,
      canvas.width,
      canvas.height,
    );

    return await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (image) => {
          if (image) {
            resolve(image);
          } else {
            reject(new Error("Unable to prepare photograph."));
          }
        },
        "image/jpeg",
        0.85,
      );
    });
  } finally {
    bitmap.close();
  }
}

async function removePendingREImage(
  artefactId: string,
): Promise<void> {
  try {
    await deleteObject(
      ref(storage, `re-artefacts/pending/${artefactId}`),
    );
  } catch (error) {
    if (
      (error as { code?: string }).code !==
      "storage/object-not-found"
    ) {
      throw error;
    }
  }
}

export async function approveREArtefact(
  artefactId: string,
  title: string,
  description: string,
  sources: string = "",
  question: string = "",
): Promise<void> {
  if (!/^[a-zA-Z0-9]{20}$/.test(artefactId)) {
    throw new Error("Invalid artefact ID.");
  }

  title = title.trim();
  description = description.trim();
  sources = sources.trim();
  question = question.trim();

  if (!sources || sources.length > 2000 || question.length > 500) {
    throw new Error("Invalid research sources or question.");
  }

  if (
    !title ||
    title.length > 100 ||
    !description ||
    description.length > 1000
  ) {
    throw new Error("Invalid artefact details.");
  }

  const submissionRef = doc(
    db,
    "reArtefactSubmissions",
    artefactId,
  );

  const snapshot = await getDoc(submissionRef);

  if (!snapshot.exists()) {
    throw new Error("Submission no longer exists.");
  }

  const submission = snapshot.data();

  if (submission.status !== "pending") {
    throw new Error("Submission is no longer pending.");
  }

  const religions = [
    "christianity",
    "islam",
    "hinduism",
    "buddhism",
    "sikhism",
    "judaism",
  ];

  if (!religions.includes(submission.religionId)) {
    throw new Error("Invalid religion.");
  }

  const originalImage = await getREArtefactImage(artefactId);
  const cleanImage = await cleanREArtefactImage(originalImage);

  const publishedImageRef = ref(
    storage,
    `re-artefacts/published/${artefactId}`,
  );

  await uploadBytes(publishedImageRef, cleanImage, {
    contentType: "image/jpeg",
  });

  const imageUrl = await getDownloadURL(publishedImageRef);

  const batch = writeBatch(db);

  batch.set(
    doc(db, "reArtefacts", artefactId),
    {
      religionId: submission.religionId,
      title,
      description,
      sources,
      question,
      imageUrl,
      publishedAt: serverTimestamp(),
    },
  );

  batch.delete(submissionRef);

  await batch.commit();

  try {
    await removePendingREImage(artefactId);
  } catch (error) {
    console.error(
      "Published successfully, but pending image cleanup failed:",
      error,
    );
  }
}

export async function rejectREArtefact(
  artefactId: string,
): Promise<void> {
  if (!/^[a-zA-Z0-9]{20}$/.test(artefactId)) {
    throw new Error("Invalid artefact ID.");
  }

  const submissionRef = doc(
    db,
    "reArtefactSubmissions",
    artefactId,
  );

  const snapshot = await getDoc(submissionRef);

  if (!snapshot.exists() || snapshot.data().status !== "pending") {
    throw new Error("Submission is no longer pending.");
  }

  await removePendingREImage(artefactId);

  await deleteDoc(submissionRef);
}

export async function updateREArtefact(
  artefactId: string,
  title: string,
  description: string,
  sources: string = "",
  question: string = "",
): Promise<void> {
  if (!/^[a-zA-Z0-9]{20}$/.test(artefactId)) {
    throw new Error("Invalid artefact ID.");
  }

  title = title.trim();
  description = description.trim();
  sources = sources.trim();
  question = question.trim();

  if (!sources || sources.length > 2000 || question.length > 500) {
    throw new Error("Invalid research sources or question.");
  }

  if (
    !title ||
    title.length > 100 ||
    !description ||
    description.length > 1000
  ) {
    throw new Error("Invalid artefact details.");
  }

  await updateDoc(
    doc(db, "reArtefacts", artefactId),
    {
      title,
      description,
      sources,
      question,
      updatedAt: serverTimestamp(),
    },
  );
}

export async function deleteREArtefact(
  artefactId: string,
): Promise<void> {
  if (!/^[a-zA-Z0-9]{20}$/.test(artefactId)) {
    throw new Error("Invalid artefact ID.");
  }

  const artefactRef = doc(
    db,
    "reArtefacts",
    artefactId,
  );

  const imageRef = ref(
    storage,
    `re-artefacts/published/${artefactId}`,
  );

  try {
    await deleteObject(imageRef);
  } catch (error) {
    if (
      (error as { code?: string }).code !==
      "storage/object-not-found"
    ) {
      throw error;
    }
  }

  await deleteDoc(artefactRef);
}


export async function updatePendingREArtefact(
  id: string,
  title: string,
  description: string,
  sources: string,
  question: string,
): Promise<void> {
  title = title.trim();
  description = description.trim();
  sources = sources.trim();
  question = question.trim();

  if (
    !title || title.length > 100 ||
    !description || description.length > 1000 ||
    !sources || sources.length > 2000 ||
    question.length > 500
  ) {
    throw new Error("Invalid artefact details.");
  }

  await updateDoc(
    doc(db, "reArtefactSubmissions", id),
    { title, description, sources, question },
  );
}
