"use client";

import { useState } from "react";
import type {
  REArtefactSubmission,
} from "@/components/shared/re/artefactTypes";
import REArtefactPreview from "./REArtefactPreview";
import { updatePendingREArtefact } from "@/app/lib/reArtefacts";

type REArtefactModerationCardProps = {
  artefact: REArtefactSubmission;
  onApprove: (
    id: string,
    title: string,
    description: string,
    sources: string,
    question: string,
  ) => Promise<void>;
  onReject: (id: string) => Promise<void>;
};

export default function REArtefactModerationCard({
  artefact,
  onApprove,
  onReject,
}: REArtefactModerationCardProps) {
  const [title, setTitle] = useState(artefact.title);
  const [description, setDescription] = useState(
    artefact.description,
  );
  const [sources, setSources] = useState(artefact.sources ?? "");
  const [question, setQuestion] = useState(artefact.question ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const valid =
    title.trim().length > 0 &&
    title.trim().length <= 100 &&
    description.trim().length > 0 &&
    description.trim().length <= 1000 &&
    sources.trim().length > 0 &&
    sources.trim().length <= 2000 &&
    question.trim().length <= 500;

  async function handleSave() {
    if (busy || !valid) return;

    setBusy(true);
    setError("");
    setSuccess("");

    try {
      await updatePendingREArtefact(
        artefact.id,
        title,
        description,
        sources,
        question,
      );
      setSuccess("Changes saved. Discovery is still pending.");
    } catch {
      setError("Unable to save changes. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleApprove() {
    if (busy || !valid) return;

    setBusy(true);
    setError("");

    try {
      await onApprove(
        artefact.id,
        title.trim(),
        description.trim(),
        sources.trim(),
        question.trim(),
      );
    } catch {
      setError("Unable to approve this discovery. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleReject() {
    if (busy) return;

    if (!window.confirm("Reject and remove this discovery?")) {
      return;
    }

    setBusy(true);
    setError("");

    try {
      await onReject(artefact.id);
    } catch {
      setError("Unable to reject this discovery. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="overflow-hidden rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <REArtefactPreview
        artefactId={artefact.id}
        title={artefact.title}
      />

      <p className="mt-5 text-xs font-bold uppercase tracking-widest text-stone-500">
        {artefact.religionId}
      </p>

      <label className="mt-4 block">
        <span className="text-sm font-semibold">
          Artefact name
        </span>

        <input
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={100}
          disabled={busy}
          className="mt-2 w-full rounded-lg border border-stone-300 p-3"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-semibold">
          Description
        </span>

        <textarea
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={1000}
          rows={5}
          disabled={busy}
          className="mt-2 w-full rounded-lg border border-stone-300 p-3"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-semibold">Research sources</span>
        <textarea
          value={sources}
          onChange={(event) => setSources(event.target.value)}
          maxLength={2000}
          rows={4}
          disabled={busy}
          className="mt-2 w-full rounded-lg border border-stone-300 p-3"
        />
      </label>

      <label className="mt-4 block">
        <span className="text-sm font-semibold">Further questions</span>
        <textarea
          value={question}
          onChange={(event) => setQuestion(event.target.value)}
          maxLength={500}
          rows={3}
          disabled={busy}
          className="mt-2 w-full rounded-lg border border-stone-300 p-3"
        />
      </label>

      <p className="mt-4 text-sm text-stone-600">
        Before publishing, check that the photograph and
        description contain no personal information and
        that the artefact is suitable for public display. Check every research source, link and question before publishing.
      </p>

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      {success && (
        <p role="status" className="mt-4 text-sm text-green-700">
          {success}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={handleSave}
          disabled={busy || !valid}
          className="rounded-lg bg-stone-100 px-4 py-3 font-semibold text-stone-800 hover:bg-stone-200 disabled:opacity-50"
        >
          Save changes
        </button>

        <button
          type="button"
          onClick={handleApprove}
          disabled={busy || !valid}
          className="rounded-lg bg-green-700 px-4 py-3 font-semibold text-white disabled:opacity-50"
        >
          {busy ? "Processing..." : "Approve and publish"}
        </button>

        <button
          type="button"
          onClick={handleReject}
          disabled={busy}
          className="rounded-lg bg-red-50 px-4 py-3 font-semibold text-red-700 disabled:opacity-50"
        >
          Reject
        </button>
      </div>
    </article>
  );
}
