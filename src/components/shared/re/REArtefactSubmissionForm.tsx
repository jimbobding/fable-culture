"use client";

import { useState, type FormEvent } from "react";
import type { REReligionId, RETheme } from "./types";

export type REArtefactFormValues = {
  religionId: REReligionId;
  title: string;
  description: string;
  sources: string;
  question: string;
  file: File;
};

type Props = {
  theme: RETheme;
  selectedReligionId: REReligionId;
  onSubmit: (values: REArtefactFormValues) => Promise<void>;
  onClose: () => void;
};

const religions: { id: REReligionId; name: string }[] = [
  { id: "christianity", name: "Christianity" },
  { id: "islam", name: "Islam" },
  { id: "hinduism", name: "Hinduism" },
  { id: "buddhism", name: "Buddhism" },
  { id: "sikhism", name: "Sikhism" },
  { id: "judaism", name: "Judaism" },
];

export default function REArtefactSubmissionForm({
  theme,
  selectedReligionId,
  onSubmit,
  onClose,
}: Props) {
  const religionId = selectedReligionId;
  const religionName = religions.find(
    (religion) => religion.id === religionId,
  )?.name ?? religionId;
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [sources, setSources] = useState("");
  const [question, setQuestion] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(event: FormEvent) {
    event.preventDefault();
    setError("");

    if (!religionId || !title.trim() || !description.trim() || !sources.trim() || !file) {
      setError("Please complete all required fields.");
      return;
    }

    if (!["image/jpeg", "image/png", "image/webp"].includes(file.type)) {
      setError("Please choose a JPG, PNG or WebP photograph.");
      return;
    }

    if (file.size > 15 * 1024 * 1024) {
      setError("Please choose a photograph smaller than 15 MB.");
      return;
    }

    try {
      setSubmitting(true);

      await onSubmit({
        religionId,
        title: title.trim(),
        description: description.trim(),
        sources: sources.trim(),
        question: question.trim(),
        file,
      });

      setSubmitted(true);
    } catch {
      setError("We couldn't save your discovery. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  const fieldClass =
    "mt-2 w-full rounded-lg border bg-transparent p-3";

  if (submitted) {
    return (
      <div className="py-8 text-center">
        <h3 className="text-3xl font-black">
          Nice discovery!
        </h3>
        <p className="mt-4">
          Your discovery has been sent for teacher approval.
        </p>
        <button
          type="button"
          onClick={onClose}
          className="mt-6 rounded-lg px-6 py-3 font-bold"
          style={{ backgroundColor: theme.primary, color: "#ffffff" }}
        >
          Done
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <h3 className="text-3xl font-black">
        Share your discovery
      </h3>

      <p style={{ color: theme.mutedText }}>
        Tell us about something you found in the {religionName} resource box.
      </p>



      <label className="block font-bold">
        What is the artefact called?
        <input
          required
          maxLength={100}
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          className={fieldClass}
          placeholder="Name of the object"
        />
      </label>

      <label className="block font-bold">
        Add a photograph
        <input
          required
          type="file"
          accept="image/jpeg,image/png,image/webp"
          onChange={(event) =>
            setFile(event.target.files?.[0] ?? null)
          }
          className={fieldClass}
        />
      </label>

      <p className="text-sm" style={{ color: theme.mutedText }}>
        Photograph the object only. Do not include people or
        personal information.
      </p>

      <label className="block font-bold">
        What have you discovered?
        <textarea
          required
          maxLength={1000}
          rows={4}
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          className={fieldClass}
          placeholder="What is it used for? Why is it important?"
        />
      </label>

      <label className="block font-bold">
        Where did you find your information?
        <textarea
          required
          maxLength={2000}
          rows={4}
          value={sources}
          onChange={(event) => setSources(event.target.value)}
          className={fieldClass}
          placeholder="Website links, book titles or information cards. Add one source per line."
        />
      </label>

      <label className="block font-bold">
        What else would you like to find out? (Optional)
        <textarea
          maxLength={500}
          rows={3}
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          className={fieldClass}
          placeholder="Is there anything you are still curious about?"
        />
      </label>

      {error && (
        <p role="alert" className="font-bold text-red-700">
          {error}
        </p>
      )}

      <div className="flex flex-wrap gap-3">
        <button
          type="submit"
          disabled={submitting}
          className="rounded-lg px-6 py-3 font-bold disabled:opacity-50"
          style={{ backgroundColor: theme.primary, color: "#ffffff" }}
        >
          {submitting ? "Submitting..." : "Submit discovery"}
        </button>

        <button
          type="button"
          onClick={onClose}
          disabled={submitting}
          className="px-4 py-3 font-bold"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
