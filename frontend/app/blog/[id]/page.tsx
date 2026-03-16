"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import api, { setAuthToken } from "@/lib/api";
import axios from "axios";

interface Blog {
  _id: string;
  title: string;
  author: string;
  description: string;
}

export default function BlogDetailsPage() {
  const { id } = useParams();
  const router = useRouter();
  const [blog, setBlog] = useState<Blog | null>(null);

  useEffect(() => {
    const fetchBlog = async () => {
      try {
        const res = await api.get(`/blog/${id}`);
        setBlog(res.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchBlog();
  }, [id]);

  const handleDelete = async () => {
    const token = localStorage.getItem("token");
    setAuthToken(token);

    try {
      await api.delete(`/blog/${id}`);
      router.push("/blogs");
    } catch (error) {
      const message = axios.isAxiosError(error)
        ? error.response?.data?.message || "Delete failed"
        : "Delete failed";
      alert(message);
    }
  };

  if (!blog) return <p>Loading...</p>;

  return (
    <div className="max-w-3xl mx-auto mt-10">
      <h1 className="text-3xl font-bold">{blog.title}</h1>
      <p className="text-gray-500 mt-2">By {blog.author}</p>
      <p className="mt-4">{blog.description}</p>

      <div className="flex gap-4 mt-6">
        <Link
          href={`/edit-blog/${blog._id}`}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Edit
        </Link>
        <button
          onClick={handleDelete}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Delete
        </button>
      </div>
    </div>
  );
}
