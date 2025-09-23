"use client";

import { useEffect } from "react";
import { usePosts } from "@/app/store/posts";
import Link from "next/link";

export default function PostsPage() {
  const { items, loading, error, fetchData } = usePosts();

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  if (loading) return <p className="text-center mt-10 text-gray-600">กำลังโหลดโพสต์...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">ผิดพลาด: {error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-blue-600">📌 Posts</h1>
      <div className="space-y-4">
        {items.slice(0, 10).map((post) => (
          <div
            key={post.id}
            className="p-4 border rounded-xl shadow-sm hover:shadow-md transition bg-white"
          >
            <h2 className="text-xl font-semibold mb-2">{post.title}</h2>
            <p className="text-gray-700 mb-3">{post.body}</p>
            <Link
              href={`/posts/${post.id}/comments`}
              className="text-blue-600 hover:underline font-medium"
            >
              💬 ดูคอมเมนต์ของโพสต์นี้
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
}
