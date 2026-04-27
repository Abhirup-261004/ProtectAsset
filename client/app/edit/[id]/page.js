"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import api from "../../../lib/api";
import AssetForm from "../../../components/AssetForm";

export default function EditPage() {
  const params = useParams();
  const router = useRouter();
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

  const handleUpdate = async (formData) => {
    try {
      await api.put(`/assets/${params.id}`, formData);
      router.push("/");
    } catch (error) {
      console.error("Error updating asset:", error);
    }
  };

  if (loading) {
    return <p>Loading asset...</p>;
  }

  if (!asset) {
    return <p>Asset not found.</p>;
  }

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/" className="mb-4 inline-block text-sm">
        Back to Home
      </Link>
      <h1 className="mb-4 text-3xl font-bold text-slate-800">Edit Asset</h1>
      <p className="mb-6 text-sm text-slate-600">
        Update the asset details, review status, and monitoring notes.
      </p>
      <AssetForm
        initialValues={{
          title: asset.title,
          description: asset.description,
          assetType: asset.assetType || "Image",
          platform: asset.platform || "Website",
          status: asset.status || "Under Review",
          sourceUrl: asset.sourceUrl || "",
          notes: asset.notes || "",
          lastCheckedAt: asset.lastCheckedAt || ""
        }}
        buttonText="Update Asset"
        onSubmit={handleUpdate}
      />
    </div>
  );
}
