import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";
import { useSelector, useDispatch } from "react-redux";
import { addPost } from "../redux/features/postSlice";

const API_URL = " http://localhost:5000";

const CreatePost = ({ currentUser }) => {
  const { id } = useParams();
  const navigate = useNavigate();

  const dispacth=useDispatch()


  const isEditMode = Boolean(id);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [imageFile, setImageFile] = useState(null); // 🔹 New image file
  const [preview, setPreview] = useState(null); // 🔹 Preview image URL
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);

  // 🔹 Fetch post for edit mode
  useEffect(() => {
    if (!isEditMode) return;

    const fetchPost = async () => {
      try {
        setFetching(true);
        const res = await api.get(`/post/get/${id}`);
        const post = res.data;

        setTitle(post.title);
        setContent(post.content);

        if (post.image) {
          setPreview(`${API_URL}/uploads/postImages/${post.image}`);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setFetching(false);
      }
    };

    fetchPost();
  }, [id, isEditMode]);

  // 🔹 Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setImageFile(file);
    setPreview(URL.createObjectURL(file));
  };

  // 🔹 Handle form submit
  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const formData = new FormData();
      formData.append("title", title);
      formData.append("content", content);

      if (imageFile) formData.append("image", imageFile); 

      await dispacth(addPost(formData))

      if (isEditMode) {
        await api.put(`/post/update/${id}`, formData);
      } 
      // else {
      //   await api.post("/post/create", formData);
      // }

      navigate("/posts");
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  // ⏳ Loading state while fetching post
  if (fetching) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600 text-lg">Loading post...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-2xl rounded-xl shadow-md p-8">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          {isEditMode ? "Update Post" : "Create New Post"}
        </h1>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          <input
            type="text"
            placeholder="Post title"
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

          <textarea
            rows="6"
            placeholder="Write your content..."
            className="border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />

          {/* 🔹 Image Upload */}
          <div>
            <label className="block mb-2 font-medium text-gray-700">Post Image (optional)</label>
            <input
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 w-full max-h-64 object-cover rounded-lg border"
              />
            )}
          </div>

          <button
            disabled={loading}
            className="bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
          >
            {loading ? "Saving..." : isEditMode ? "Update Post" : "Create Post"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default CreatePost;
