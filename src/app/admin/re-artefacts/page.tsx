"use client";

import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/firebaseConfig";

import Link from "next/link";
import { useEffect, useState } from "react";
import REArtefactModerationCard from "@/components/admin/re/REArtefactModerationCard";
import REPublishedArtefactCard from "@/components/admin/re/REPublishedArtefactCard";

import type {
  REArtefactSubmission,
  REArtefact,
} from "@/components/shared/re/artefactTypes";

import {
  subscribeToPendingREArtefacts,
  subscribeToREArtefacts,
  approveREArtefact,
  rejectREArtefact,
} from "@/app/lib/reArtefacts";

export default function REArtefactsAdminPage() {
  const [artefacts, setArtefacts] = useState<REArtefactSubmission[]>([]);
  const [submissionsLoading, setSubmissionsLoading] = useState(true);
  const [submissionsError, setSubmissionsError] = useState("");
  const [published, setPublished] = useState<REArtefact[]>([]);
  const [publishedLoading, setPublishedLoading] = useState(true);
  const [publishedError, setPublishedError] = useState("");

  const [authReady, setAuthReady] = useState(false);

  useEffect(() => {
    return onAuthStateChanged(auth, (user) => {
      setAuthReady(Boolean(user));

      if (!user) {
        window.location.replace(
          "/password?from=/admin/re-artefacts"
        );
      }
    });
  }, []);

  useEffect(() => {
    if (!authReady) return;
    setArtefacts([]);
    setSubmissionsError("");
    setSubmissionsLoading(true);


    return subscribeToPendingREArtefacts(
      (submissions) => {
        setArtefacts(submissions);
        setSubmissionsLoading(false);
        setSubmissionsError("");
      },
      (error) => {
        console.error("Unable to load R.E. submissions:", error);
        setArtefacts([]);
        setSubmissionsError(
          "Unable to load submissions. Check your teacher permissions.",
        );
        setSubmissionsLoading(false);
      },
    );
  }, [authReady]);

  useEffect(() => {
    if (!authReady) return;
    setPublished([]);
    setPublishedError("");
    setPublishedLoading(true);


    return subscribeToREArtefacts(
      (artefacts) => {
        setPublished(artefacts);
        setPublishedLoading(false);
        setPublishedError("");
      },
      (error) => {
        console.error("Unable to load published artefacts:", error);
        setPublished([]);
        setPublishedError("Unable to load published artefacts.");
        setPublishedLoading(false);
      },
    );
  }, [authReady]);

  return (
    <main className="min-h-screen bg-stone-50">
      <div className="mx-auto max-w-6xl px-6 py-10">
        <section className="mb-10 rounded-3xl border border-stone-200 bg-white p-8 shadow-sm">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-stone-900">
                R.E. Artefacts
              </h1>

              <p className="mt-2 text-stone-600">
                Review pupil discoveries and manage our shared
                collection of religious artefacts.
              </p>
            </div>

            <Link
              href="/admin"
              className="rounded-xl border border-stone-300 bg-white px-4 py-2 text-sm font-semibold text-stone-700 hover:bg-stone-100"
            >
              ← Back to Admin
            </Link>
          </div>
        </section>

            <section className="rounded-2xl border border-stone-200 bg-white p-6">
              <h2 className="text-2xl font-bold text-stone-900">
                Pending discoveries
              </h2>

              <p className="mt-2 text-sm text-stone-600">
                {artefacts.length} discoveries awaiting review
              </p>

              {submissionsLoading ? (
                <p role="status" className="mt-6 text-stone-600">
                  Loading discoveries...
                </p>
              ) : submissionsError ? (
                <p role="alert" className="mt-6 text-red-700">
                  {submissionsError}
                </p>
              ) : artefacts.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-stone-300 p-8 text-center">
                  <p className="font-semibold text-stone-700">
                    You're all caught up!
                  </p>

                  <p className="mt-2 text-sm text-stone-500">
                    New pupil discoveries will appear here.
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {artefacts.map((artefact) => (
                    <REArtefactModerationCard
                      key={artefact.id}
                      artefact={artefact}
                      onApprove={approveREArtefact}
                      onReject={rejectREArtefact}
                    />
                  ))}
                </div>
              )}
            </section>

            <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6">
              <h2 className="text-2xl font-bold text-stone-900">
                Published artefacts
              </h2>

              <p className="mt-2 text-sm text-stone-600">
                {published.length} artefacts in our shared collection
              </p>

              {publishedLoading ? (
                <p role="status" className="mt-6 text-stone-600">
                  Loading published artefacts...
                </p>
              ) : publishedError ? (
                <p role="alert" className="mt-6 text-red-700">
                  {publishedError}
                </p>
              ) : published.length === 0 ? (
                <div className="mt-6 rounded-xl border border-dashed border-stone-300 p-8 text-center">
                  <p className="font-semibold text-stone-700">
                    No published artefacts yet.
                  </p>

                  <p className="mt-2 text-sm text-stone-500">
                    Approved discoveries will appear here.
                  </p>
                </div>
              ) : (
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                  {published.map((artefact) => (
                    <REPublishedArtefactCard
                      key={artefact.id}
                      artefact={artefact}
                    />
                  ))}
                </div>
              )}
            </section>
      </div>
    </main>
  );
}
