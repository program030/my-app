"use client";

import { useEffect } from "react";
import { useComments } from "@/app/store/comments";
import Link from "next/link";

type Props = {
  params: { id: string };
};

export default function CommentsPage({ params }: Props) {
  const { id } = params;
  const { items, loading, error, fetchByPostId } = useComments();

  useEffect(() => {
    fetchByPostId(Number(id));
  }, [id, fetchByPostId]);

  if (loading) return <p className="text-center mt-10 text-gray-600">กำลังโหลดคอมเมนต์...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">ผิดพลาด: {error}</p>;

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-blue-600">
        💬 Comments for Post {id}
      </h1>

      <div className="space-y-4">
        {items.map((c) => (
          <div
            key={c.id}
            className="p-4 border rounded-xl bg-gray-50 shadow-sm hover:bg-gray-100 transition"
          >
            <h3 className="font-semibold text-gray-800">{c.name}</h3>
            <p className="text-sm text-gray-500 mb-2">{c.email}</p>
            <p className="text-gray-700">{c.body}</p>
          </div>
        ))}
      </div>

      <div className="mt-6">
        <Link
          href="/posts"
          className="inline-block px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition"
        >
          ⬅️ กลับไปที่ Posts
        </Link>
      </div>
    </div>
  );
}
