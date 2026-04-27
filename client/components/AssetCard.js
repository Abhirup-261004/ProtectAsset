"use client";

import Link from "next/link";
import api from "../lib/api";

export default function AssetCard({ asset, onDelete }) {
  const statusColors = {
    Protected: "bg-emerald-100 text-emerald-700",
    "Under Review": "bg-amber-100 text-amber-700",
    Flagged: "bg-red-100 text-red-700"
  };

  const handleDelete = async () => {
    const confirmed = window.confirm("Do you want to delete this asset?");

    if (!confirmed) {
      return;
    }

    await api.delete(`/assets/${asset.id}`);
    onDelete(asset.id);
  };

  return (
    <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
      <div className="flex flex-wrap items-center gap-2">
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            statusColors[asset.status] || "bg-slate-100 text-slate-700"
          }`}
        >
          {asset.status}
        </span>
        <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {asset.assetType}
        </span>
      </div>

      <h2 className="mt-3 text-xl font-semibold text-slate-800">{asset.title}</h2>
      <p className="mt-2 text-sm text-slate-600">{asset.description}</p>

      <div className="mt-4 grid gap-2 text-sm text-slate-600">
        <p>
          <span className="font-medium text-slate-800">Platform:</span> {asset.platform}
        </p>
        <p>
          <span className="font-medium text-slate-800">Last Checked:</span>{" "}
          {asset.lastCheckedAt || "Not added"}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-3 text-sm">
        <Link
          href={`/assets/${asset.id}`}
          className="rounded-md bg-slate-900 px-3 py-2 text-white"
        >
          View
        </Link>
        <Link
          href={`/edit/${asset.id}`}
          className="rounded-md bg-amber-500 px-3 py-2 text-white"
        >
          Edit
        </Link>
        <button
          type="button"
          onClick={handleDelete}
          className="rounded-md bg-red-500 px-3 py-2 text-white"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
