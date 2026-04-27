"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import api from "../../../lib/api";

export default function AssetDetailsPage() {
  const params = useParams();
  const [asset, setAsset] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchAsset();
  }, []);

  const fetchAsset = async () => {
    try {
      const response = await api.get(`/assets/${params.id}`);
      setAsset(response.data);
    } catch (error) {
      console.error("Error fetching asset:", error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return <p>Loading asset...</p>;
  }

  if (!asset) {
    return <p>Asset not found.</p>;
  }

  return (
    <div className="mx-auto max-w-3xl rounded-2xl bg-white p-6 shadow-sm ring-1 ring-slate-200">
      <Link href="/" className="mb-4 inline-block text-sm">
        Back to Home
      </Link>
      <div className="flex flex-wrap gap-2">
        <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-semibold text-blue-700">
          {asset.assetType}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {asset.status}
        </span>
      </div>
      <h1 className="mt-4 text-3xl font-bold text-slate-800">{asset.title}</h1>
      <p className="mt-3 text-slate-600">{asset.description}</p>

      <div className="mt-6 grid gap-4 rounded-lg bg-slate-100 p-4 text-sm text-slate-700 md:grid-cols-2">
        <p>
          <span className="font-semibold">Asset ID:</span> {asset.id}
        </p>
        <p>
          <span className="font-semibold">Platform:</span> {asset.platform}
        </p>
        <p>
          <span className="font-semibold">Last Checked:</span>{" "}
          {asset.lastCheckedAt || "Not added"}
        </p>
        <p>
          <span className="font-semibold">Source URL:</span>{" "}
          {asset.sourceUrl ? (
            <a
              href={asset.sourceUrl}
              target="_blank"
              rel="noreferrer"
              className="break-all text-blue-600 underline"
            >
              Open source
            </a>
          ) : (
            "Not added"
          )}
        </p>
      </div>

      <div className="mt-6 rounded-lg border border-slate-200 p-4">
        <h2 className="text-lg font-semibold text-slate-800">Monitoring Notes</h2>
        <p className="mt-2 text-sm text-slate-600">
          {asset.notes || "No monitoring notes added yet."}
        </p>
      </div>
    </div>
  );
}
