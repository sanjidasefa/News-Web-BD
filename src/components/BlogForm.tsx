"use client";
import { useState } from "react";

export default function BlogForm() {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      const res = await fetch("/api/post-blog", {
        method: "POST",
        body: JSON.stringify({ title, content }),
      });

      if (res.ok) {
        alert("Success! Published and Shared.");
        setTitle("");
        setContent("");
      }
    } catch (error) {
      console.error("Error:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded-xl shadow-lg border border-gray-100">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">Create New Blog Post</h1>
        <p className="text-gray-500">Post automatically to your Website, Facebook, and YouTube.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Title Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Blog Title</label>
          <input 
            type="text" 
            value={title}
            placeholder="Enter a catchy title..." 
            onChange={(e) => setTitle(e.target.value)} 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            required
          />
        </div>

        {/* Content Input */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
          <textarea 
            value={content}
            placeholder="Write your amazing story here..." 
            onChange={(e) => setContent(e.target.value)} 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg h-60 focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition"
            required
          />
        </div>

        {/* Action Buttons */}
        <div className="flex items-center justify-end gap-4">
          <button 
            type="button" 
            className="px-6 py-2 text-gray-600 hover:bg-gray-100 rounded-lg transition"
          >
            Save Draft
          </button>
          <button 
            type="submit" 
            disabled={loading}
            className={`px-8 py-2 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 transition ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {loading ? "Publishing..." : "Publish & Share"}
          </button>
        </div>
      </form>
    </div>
  );
}