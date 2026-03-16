"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import api from "@/lib/api";

type Blog = {
  _id?: string;
  id?: string;
  title: string;
  author: string;
  description?: string;
};

export default function BlogsPage() {
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchBlogs = async () => {
      try {
        setLoading(true);
        const res = await api.get(
          `/blogs?page=${page}&limit=10&search=${search}`,
        );
        setBlogs(res.data.blogs || []);
        setTotalPages(res.data.totalPages || 1);
      } catch (error) {
        console.error("Failed to fetch blogs:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchBlogs();
  }, [page, search]);

  return (
    <div>
      <div className="flex justify-between mb-4">
        <h1 className="text-2xl font-bold">Blogs</h1>
        <Link
          href="/create-blog"
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Create Blog
        </Link>
      </div>

      <input
        type="text"
        placeholder="Search blogs..."
        className="w-full border p-2 mb-4"
        value={search}
        onChange={(e) => {
          setPage(1);
          setSearch(e.target.value);
        }}
      />

      {loading ? (
        <p>Loading...</p>
      ) : blogs.length === 0 ? (
        <p>No blogs found.</p>
      ) : (
        <div className="space-y-4">
          {blogs.map((blog) => (
            <div
              key={blog._id || blog.id}
              className="border p-4 rounded shadow"
            >
              <h2 className="text-xl font-semibold">{blog.title}</h2>
              <p className="text-gray-600">By {blog.author}</p>
              <p>{blog.description?.slice(0, 100)}...</p>

              <Link
                href={`/blog/${blog._id || blog.id}`}
                className="text-blue-600"
              >
                Read More
              </Link>
            </div>
          ))}
        </div>
      )}

      <div className="flex gap-2 mt-6">
        <button
          className="border px-3 py-1"
          disabled={page === 1}
          onClick={() => setPage(page - 1)}
        >
          Prev
        </button>

        <span>
          {page} / {totalPages}
        </span>

        <button
          className="border px-3 py-1"
          disabled={page === totalPages}
          onClick={() => setPage(page + 1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}
