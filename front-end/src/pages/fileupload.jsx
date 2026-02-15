import axios from "axios";
import { useState } from "react";

function Upload() {
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState(0);
  const [message, setMessage] = useState("");

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    // Optional validation
    if (!selected.type.startsWith("image/")) {
      setMessage("Only image files are allowed");
      return;
    }

    if (selected.size > 5 * 1024 * 1024) {
      setMessage("File must be under 5MB");
      return;
    }

    setMessage("");
    setFile(selected);
  };

  const handleUpload = async () => {
    if (!file) {
      setMessage("Please select a file");
      return;
    }

    try {
      setLoading(true);
      setProgress(0);

      const formData = new FormData();
      // 🔴 IMPORTANT: must match upload.single("profile")
      formData.append("profile", file);

      await axios.post("http://localhost:5000/api/upload", formData, {
        onUploadProgress: (progressEvent) => {
          const percent = Math.round(
            (progressEvent.loaded * 100) / progressEvent.total
          );
          setProgress(percent);
        },
      });

      setMessage("Profile uploaded successfully ✅");
      setFile(null);
    } catch (error) {
      setMessage(
        error.response?.data?.error || "Upload failed ❌"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-6 space-y-5">
        <h2 className="text-2xl font-semibold text-center">
          Upload Profile Image
        </h2>

        {/* Upload Box */}
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-gray-300 rounded-lg p-6 cursor-pointer hover:border-blue-500 transition">
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleFileChange}
          />
          <p className="text-gray-600">Click to upload</p>
          <p className="text-sm text-gray-400">PNG, JPG up to 5MB</p>
        </label>

        {/* File Name */}
        {file && (
          <div className="text-sm bg-gray-50 p-2 rounded text-gray-700">
            📄 {file.name}
          </div>
        )}

        {/* Progress */}
        {loading && (
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div
              className="bg-blue-600 h-2 rounded-full transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        )}

        {/* Message */}
        {message && (
          <p className="text-center text-sm text-gray-600">
            {message}
          </p>
        )}

        {/* Button */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className={`w-full py-2 rounded-lg text-white font-medium transition
            ${
              loading
                ? "bg-gray-400 cursor-not-allowed"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
        >
          {loading ? "Uploading..." : "Upload"}
        </button>
      </div>
    </div>
  );
}

export default Upload;
