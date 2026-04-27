"use client";

import { useState } from "react";
import { createPost } from "@/app/actions/post";

interface CreatePostProps {
  user: {
    name?: string | null;
    image?: string | null;
  };
}

export default function CreatePost({ user }: CreatePostProps) {
  const [content, setContent] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(formData: FormData) {
    setSubmitting(true);
    try {
      await createPost(formData);
      setContent("");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white border border-gray-200 rounded-2xl p-5 mb-4">
      <form action={handleSubmit}>
        <div className="flex items-start gap-3 mb-4">
          {user.image ? (
            <img
              src={user.image}
              alt={user.name || "User"}
              className="w-10 h-10 rounded-full object-cover"
            />
          ) : (
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center">
              <i className="fa-solid fa-user text-gray-400" />
            </div>
          )}
          <textarea
            name="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind, Developer?"
            className="flex-grow resize-none border-none outline-none text-sm min-h-[60px] bg-transparent placeholder:text-gray-400"
            rows={2}
          />
        </div>
        <div className="flex gap-3 items-center">
          <button type="button" className="btn btn-outline !py-1.5 !px-3 text-xs">
            <i className="fa-regular fa-image" /> Photo
          </button>
          <button type="button" className="btn btn-outline !py-1.5 !px-3 text-xs">
            <i className="fa-solid fa-code" /> Code
          </button>
          <button
            type="submit"
            disabled={!content.trim() || submitting}
            className="btn btn-dark !py-1.5 !px-4 text-xs ml-auto disabled:opacity-50"
          >
            {submitting ? "Posting..." : "Post"}
          </button>
        </div>
      </form>
    </div>
  );
}
