"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import api, { setAuthToken } from "@/lib/api";

export default function CreateBlogPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    author: "",
  });
  const [error, setError] = useState("");

  interface ApiError {
    response?: {
      data?: {
        message?: string;
      };
    };
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    setAuthToken(token);

    try {
      await api.post("/blog", form);
      router.push("/blogs");
    } catch (err) {
      const error = err as ApiError;
      if (
        error &&
        typeof error === "object" &&
        error.response &&
        typeof error.response === "object" &&
        error.response.data &&
        typeof error.response.data === "object" &&
        error.response.data.message
      ) {
        setError(error.response.data.message as string);
      } else {
        setError("Failed to create blog");
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Create Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          placeholder="Title"
          className="w-full border p-2"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          className="w-full border p-2"
          rows={6}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="text"
          placeholder="Author"
          className="w-full border p-2"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />
        {error && <p className="text-red-500">{error}</p>}
        <button className="bg-blue-600 text-white px-4 py-2 rounded">
          Save Blog
        </button>
      </form>
    </div>
  );
}
