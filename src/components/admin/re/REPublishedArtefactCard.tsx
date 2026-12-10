"use client";

import { useState } from "react";
import type { REArtefact } from "@/components/shared/re/artefactTypes";

import {
  updateREArtefact,
  deleteREArtefact,
} from "@/app/lib/reArtefacts";

type REPublishedArtefactCardProps = {
  artefact: REArtefact;
};

export default function REPublishedArtefactCard({
  artefact,
}: REPublishedArtefactCardProps) {
  const [title, setTitle] = useState(artefact.title);
  const [description, setDescription] = useState(
    artefact.description,
  );
  const [editing, setEditing] = useState(false);
  const [sources, setSources] = useState(artefact.sources ?? "");
  const [question, setQuestion] = useState(artefact.question ?? "");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const valid =
    title.trim().length > 0 &&
    title.trim().length <= 100 &&
    description.trim().length > 0 &&
    description.trim().length <= 1000 &&
    sources.trim().length > 0 &&
    sources.trim().length <= 2000 &&
    question.trim().length <= 500;

  function startEditing() {
    setTitle(artefact.title);
    setDescription(artefact.description);
    setSources(artefact.sources ?? "");
    setQuestion(artefact.question ?? "");
    setError("");
    setEditing(true);
  }

  async function handleSave() {
    if (busy || !valid) return;

    setBusy(true);
    setError("");

    try {
      await updateREArtefact(
        artefact.id,
        title,
        description,
        sources,
        question,
      );

      setEditing(false);
    } catch {
      setError("Unable to save changes. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  async function handleDelete() {
    if (busy) return;

    if (!window.confirm(
      "Permanently remove this artefact from the public gallery?"
    )) {
      return;
    }

    setBusy(true);
    setError("");

    try {
      await deleteREArtefact(artefact.id);
    } catch {
      setError("Unable to remove artefact. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <article className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <img
        src={artefact.imageUrl}
        alt={artefact.title}
        loading="lazy"
        className="aspect-[4/3] w-full rounded-xl bg-stone-100 object-contain"
      />

      <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-bold uppercase tracking-widest text-stone-500">
          {artefact.religionId}
        </p>

        <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-800">
          Published
        </span>
      </div>

      {editing ? (
        <div className="mt-4 space-y-4">
          <label className="block">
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

          <label className="block">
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

              </div>
      ) : (
        <div className="mt-4">
          <h3 className="text-xl font-bold text-stone-900">
            {artefact.title}
          </h3>

          <p className="mt-2 whitespace-pre-line text-sm text-stone-600">
            {artefact.description}
          </p>

          {artefact.sources && (
            <p className="mt-4 whitespace-pre-line break-words text-sm">
              <strong>Research sources</strong>{"\n"}
              {artefact.sources}
            </p>
          )}

          {artefact.question && (
            <p className="mt-4 whitespace-pre-line text-sm">
              <strong>Further questions</strong>{"\n"}
              {artefact.question}
            </p>
          )}
        </div>
      )}

      {error && (
        <p role="alert" className="mt-4 text-sm text-red-700">
          {error}
        </p>
      )}

      <div className="mt-5 flex flex-wrap gap-3">
        {editing ? (
          <>
            <button
              type="button"
              onClick={handleSave}
              disabled={busy || !valid}
              className="rounded-lg bg-green-700 px-4 py-2 font-semibold text-white disabled:opacity-50"
            >
              {busy ? "Saving..." : "Save changes"}
            </button>

            <button
              type="button"
              onClick={() => {
                setEditing(false);
                setError("");
              }}
              disabled={busy}
              className="rounded-lg bg-stone-100 px-4 py-2 font-semibold text-stone-700"
            >
              Cancel
            </button>
          </>
        ) : (
          <>
            <button
              type="button"
              onClick={startEditing}
              disabled={busy}
              className="rounded-lg bg-stone-100 px-4 py-2 font-semibold text-stone-700"
            >
              Edit
            </button>

            <button
              type="button"
              onClick={handleDelete}
              disabled={busy}
              className="rounded-lg bg-red-50 px-4 py-2 font-semibold text-red-700 disabled:opacity-50"
            >
              {busy ? "Removing..." : "Remove"}
            </button>
          </>
        )}
      </div>
    </article>
  );
}
