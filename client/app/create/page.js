"use client";

import { useRouter } from "next/navigation";
import Link from "next/link";
import api from "../../lib/api";
import AssetForm from "../../components/AssetForm";

export default function CreatePage() {
  const router = useRouter();

  const handleCreate = async (formData) => {
    try {
      await api.post("/assets", formData);
      router.push("/");
    } catch (error) {
      console.error("Error creating asset:", error);
    }
  };

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/" className="mb-4 inline-block text-sm">
        Back to Home
      </Link>
      <h1 className="mb-4 text-3xl font-bold text-slate-800">Create Asset</h1>
      <p className="mb-6 text-sm text-slate-600">
        Add an official sports media record so your team can monitor where it appears online.
      </p>
      <AssetForm buttonText="Create Asset" onSubmit={handleCreate} />
    </div>
  );
}
