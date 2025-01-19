"use client";

import { useState } from "react";
import { Button } from "../../ui/button";
import useProfile from "@/hooks/useProfile";
import { toast } from "react-toastify";

interface AddAdminProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export default function AddAdmin({ onSuccess, onCancel }: AddAdminProps) {
  const [formData, setFormData] = useState({
    email: "",
    name: "",
    password: "",
    phone: "",
    address: "",
  });
  const [loading, setLoading] = useState(false);

  const { adminSignup } = useProfile();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      setLoading(true);
      const response = await adminSignup(
        formData.email,
        formData.name,
        formData.password,
        formData.phone,
        formData.address
      );

      if (response.type === "success") {
        onSuccess();
      } else {
        toast.error(response.message);
      }
    } catch (error) {
      toast.error("Failed to add admin");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="transform hover:scale-[1.02] transition-all duration-300">
          <label className="block text-[var(--admin-text-primary)] font-semibold mb-1">
            Name
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
          />
        </div>

        <div className="transform hover:scale-[1.02] transition-all duration-300">
          <label className="block text-[var(--admin-text-primary)] font-semibold mb-1">
            Email
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
          />
        </div>

        <div className="transform hover:scale-[1.02] transition-all duration-300">
          <label className="block text-[var(--admin-text-primary)] font-semibold mb-1">
            Password
          </label>
          <input
            type="password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
          />
        </div>

        <div className="transform hover:scale-[1.02] transition-all duration-300">
          <label className="block text-[var(--admin-text-primary)] font-semibold mb-1">
            Phone
          </label>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
          />
        </div>

        <div className="transform hover:scale-[1.02] transition-all duration-300 md:col-span-2">
          <label className="block text-[var(--admin-text-primary)] font-semibold mb-1">
            Address
          </label>
          <input
            type="text"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 rounded-xl border-2 border-[var(--admin-border)] bg-[var(--admin-input-bg)] text-[var(--admin-text-primary)] focus:ring-2 focus:ring-[var(--admin-accent)] outline-none"
          />
        </div>
      </div>

      <div className="flex justify-end gap-4 mt-6">
        <Button
          type="submit"
          disabled={loading}
          className="border-2 border-[var(--admin-success)] text-[var(--admin-success)] font-bold bg-transparent hover:bg-[var(--admin-success)] hover:text-[var(--admin-text-primary)] text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
        >
          {loading ? "Adding..." : "Add Admin"}
        </Button>
        <Button
          type="button"
          onClick={onCancel}
          className="border-2 border-[var(--admin-error)] text-[var(--admin-error)] font-bold bg-transparent hover:bg-[var(--admin-error)] hover:text-[var(--admin-text-primary)] text-md px-4 py-2 rounded-lg transform hover:scale-110 duration-300"
        >
          Cancel
        </Button>
      </div>
    </form>
  );
} 