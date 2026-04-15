"use client";

import { useState } from "react";

interface DeploymentFormProps {
  onSubmit: (data: any) => void;
  onCancel: () => void;
}

const DeploymentForm = ({ onSubmit, onCancel }: DeploymentFormProps) => {
  const [formData, setFormData] = useState({
    site: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <form className="flex flex-col gap-6" onSubmit={handleSubmit}>
      <div className="flex flex-col gap-2">
        <label
          htmlFor="site"
          className="text-[0.8rem] font-semibold text-text-secondary uppercase tracking-[0.05em]"
        >
          Project Site Name
        </label>
        <input
          type="text"
          id="site"
          value={formData.site}
          onChange={(e) => setFormData({ ...formData, site: e.target.value })}
          placeholder="e.g. Skyline Towers"
          required
          className="bg-glass-bg border border-border-color rounded-lg px-4 py-3 text-text-primary text-[0.95rem] transition-all duration-200 outline-none focus:border-accent-amber focus:bg-white-5"
        />
      </div>

      <div className="flex justify-end gap-4 mt-4">
        <button
          type="button"
          onClick={onCancel}
          className="bg-transparent border border-border-color text-text-secondary px-6 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-white-3 hover:text-text-primary"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="bg-accent-amber text-black border-none px-6 py-3 rounded-lg font-semibold cursor-pointer transition-all duration-200 hover:bg-accent-amber-hover hover:-translate-y-0.5 hover:shadow-amber-glow"
        >
          Initialize Site
        </button>
      </div>
    </form>
  );
};

export default DeploymentForm;
