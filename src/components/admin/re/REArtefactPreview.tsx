"use client";

import { useEffect, useState } from "react";
import { getREArtefactImage } from "@/app/lib/reArtefacts";

type REArtefactPreviewProps = {
  artefactId: string;
  title: string;
};

export default function REArtefactPreview({
  artefactId,
  title,
}: REArtefactPreviewProps) {
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    let objectUrl = "";

    setLoading(true);
    setError("");
    setImageUrl("");

    async function loadImage() {
      try {
        const blob = await getREArtefactImage(artefactId);

        if (!active) return;

        objectUrl = URL.createObjectURL(blob);
        setImageUrl(objectUrl);
      } catch {
        if (active) {
          setError("Unable to load photograph.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    void loadImage();

    return () => {
      active = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [artefactId]);

  return (
    <div className="flex aspect-[4/3] items-center justify-center overflow-hidden rounded-xl bg-stone-100">
      {loading ? (
        <p role="status" className="text-sm text-stone-600">
          Loading photograph...
        </p>
      ) : error ? (
        <p role="alert" className="p-4 text-sm text-red-700">
          {error}
        </p>
      ) : (
        <img
          src={imageUrl}
          alt={title}
          className="h-full w-full object-contain"
        />
      )}
    </div>
  );
}
