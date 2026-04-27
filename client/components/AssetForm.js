"use client";

import { useState } from "react";

export default function AssetForm({
  initialValues = {
    title: "",
    description: "",
    assetType: "Image",
    platform: "Website",
    status: "Under Review",
    sourceUrl: "",
    notes: "",
    lastCheckedAt: ""
  },
  onSubmit,
  buttonText
}) {
  const [formData, setFormData] = useState(initialValues);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    onSubmit(formData);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-4 rounded-xl bg-white p-6 shadow-sm ring-1 ring-slate-200"
    >
      <div>
        <label htmlFor="title" className="mb-2 block text-sm font-medium text-slate-700">
          Title
        </label>
        <input
          id="title"
          name="title"
          type="text"
          value={formData.title}
          onChange={handleChange}
          placeholder="Enter asset title"
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          required
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Description
        </label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter asset description"
          rows="4"
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          required
        />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="assetType" className="mb-2 block text-sm font-medium text-slate-700">
            Asset Type
          </label>
          <select
            id="assetType"
            name="assetType"
            value={formData.assetType}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="Image">Image</option>
            <option value="Video">Video</option>
            <option value="Audio">Audio</option>
            <option value="Document">Document</option>
          </select>
        </div>

        <div>
          <label htmlFor="platform" className="mb-2 block text-sm font-medium text-slate-700">
            Platform
          </label>
          <input
            id="platform"
            name="platform"
            type="text"
            value={formData.platform}
            onChange={handleChange}
            placeholder="YouTube, Instagram, Website"
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div>
          <label htmlFor="status" className="mb-2 block text-sm font-medium text-slate-700">
            Status
          </label>
          <select
            id="status"
            name="status"
            value={formData.status}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          >
            <option value="Protected">Protected</option>
            <option value="Under Review">Under Review</option>
            <option value="Flagged">Flagged</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="lastCheckedAt"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Last Checked Date
          </label>
          <input
            id="lastCheckedAt"
            name="lastCheckedAt"
            type="date"
            value={formData.lastCheckedAt}
            onChange={handleChange}
            className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
          />
        </div>
      </div>

      <div>
        <label htmlFor="sourceUrl" className="mb-2 block text-sm font-medium text-slate-700">
          Source URL
        </label>
        <input
          id="sourceUrl"
          name="sourceUrl"
          type="url"
          value={formData.sourceUrl}
          onChange={handleChange}
          placeholder="https://example.com/original-asset"
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <div>
        <label htmlFor="notes" className="mb-2 block text-sm font-medium text-slate-700">
          Monitoring Notes
        </label>
        <textarea
          id="notes"
          name="notes"
          value={formData.notes}
          onChange={handleChange}
          placeholder="Add a short note about suspicious reuse or review steps"
          rows="3"
          className="w-full rounded-md border border-slate-300 px-3 py-2 outline-none focus:border-blue-500"
        />
      </div>

      <button
        type="submit"
        className="rounded-md bg-blue-600 px-4 py-2 font-medium text-white"
      >
        {buttonText}
      </button>
    </form>
  );
}
