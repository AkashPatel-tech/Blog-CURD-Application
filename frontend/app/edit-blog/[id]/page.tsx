"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import api, { setAuthToken } from "@/lib/api";

export default function EditBlogPage() {
  const { id } = useParams();
  const router = useRouter();
  const [form, setForm] = useState({
    title: "",
    description: "",
    author: "",
  });

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blog/${id}`);
        setForm({
          title: res.data.title,
          description: res.data.description,
          author: res.data.author,
        });
      } catch (error) {
        console.error(error);
      }
    };

    fetchBlog();
  }, [id]);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const token = localStorage.getItem("token");
    setAuthToken(token);

    try {
      await api.put(`/blog/${id}`, form);
      router.push(`/blog/${id}`);
    } catch (error) {
      if (
        error &&
        typeof error === "object" &&
        "response" in error &&
        error.response &&
        typeof error.response === "object" &&
        "data" in error.response &&
        error.response.data &&
        typeof error.response.data === "object" &&
        "message" in error.response.data
      ) {
        alert(
          (error as { response: { data: { message: string } } }).response.data
            .message,
        );
      } else {
        alert("Update failed");
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto mt-10">
      <h1 className="text-2xl font-bold mb-4">Edit Blog</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          className="w-full border p-2"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          className="w-full border p-2"
          rows={6}
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="text"
          className="w-full border p-2"
          value={form.author}
          onChange={(e) => setForm({ ...form, author: e.target.value })}
        />

        <button className="bg-green-600 text-white px-4 py-2 rounded">
          Update Blog
        </button>
      </form>
    </div>
  );
}
