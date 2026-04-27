"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "../lib/api";
import AssetCard from "../components/AssetCard";

export default function HomePage() {
  const [assets, setAssets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("All");

  useEffect(() => {
    fetchAssets();
  }, []);

  const fetchAssets = async () => {
    try {
      const response = await api.get("/assets");
      setAssets(response.data);
    } catch (error) {
      console.error("Error fetching assets:", error);
    } finally {
      setLoading(false);
    }
  };

  const removeAssetFromList = (id) => {
    setAssets((previous) => previous.filter((item) => item.id !== id));
  };

  const filteredAssets = assets.filter((asset) => {
    const matchesSearch =
      asset.title.toLowerCase().includes(searchText.toLowerCase()) ||
      asset.description.toLowerCase().includes(searchText.toLowerCase()) ||
      asset.platform.toLowerCase().includes(searchText.toLowerCase());

    const matchesStatus = selectedStatus === "All" || asset.status === selectedStatus;

    return matchesSearch && matchesStatus;
  });

  const protectedCount = assets.filter((asset) => asset.status === "Protected").length;
  const reviewCount = assets.filter((asset) => asset.status === "Under Review").length;
  const flaggedCount = assets.filter((asset) => asset.status === "Flagged").length;

  return (
    <div>
      <div className="mb-8 flex flex-col gap-4 rounded-2xl bg-slate-900 p-6 text-white sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold">protectAsset</h1>
          <p className="mt-2 max-w-2xl text-sm text-slate-300">
            Track official sports media assets and manually flag content records that need
            protection.
          </p>
        </div>
        <Link
          href="/create"
          className="rounded-md bg-blue-500 px-4 py-2 text-center font-medium text-white"
        >
          Add New Asset
        </Link>
      </div>

      <div className="mb-6 grid gap-4 md:grid-cols-3">
        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Protected Assets</p>
          <p className="mt-2 text-3xl font-bold text-emerald-600">{protectedCount}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Under Review</p>
          <p className="mt-2 text-3xl font-bold text-amber-500">{reviewCount}</p>
        </div>
        <div className="rounded-xl bg-white p-5 shadow-sm ring-1 ring-slate-200">
          <p className="text-sm text-slate-500">Flagged Issues</p>
          <p className="mt-2 text-3xl font-bold text-red-500">{flaggedCount}</p>
        </div>
      </div>

      <div className="mb-6 grid gap-4 rounded-xl bg-white p-4 shadow-sm ring-1 ring-slate-200 md:grid-cols-[2fr_1fr]">
        <input
          type="text"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
          placeholder="Search by title, description, or platform"
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
        <select
          value={selectedStatus}
          onChange={(event) => setSelectedStatus(event.target.value)}
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        >
          <option value="All">All Statuses</option>
          <option value="Protected">Protected</option>
          <option value="Under Review">Under Review</option>
          <option value="Flagged">Flagged</option>
        </select>
      </div>

      {loading ? (
        <p>Loading assets...</p>
      ) : filteredAssets.length === 0 ? (
        <p>No assets found. Create your first asset.</p>
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filteredAssets.map((asset) => (
            <AssetCard key={asset.id} asset={asset} onDelete={removeAssetFromList} />
          ))}
        </div>
      )}
    </div>
  );
}
