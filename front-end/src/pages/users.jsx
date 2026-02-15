import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = " http://localhost:5000";

const Users = () => {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [age, setAge] = useState("");
  const [password, setPassword] = useState("");

  // 🔴 NEW
  const [profileFile, setProfileFile] = useState(null);
  const [preview, setPreview] = useState(null);

  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  useEffect(() => {
    const fetchUser = async () => {
      if (!token) return;

      try {
        const res = await axios.get(`${API_URL}/user/get`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        const userData = res.data.user;

        setUser(userData);
        setName(userData.name);
        setEmail(userData.email);
        setAge(userData.age);

        if (userData.profileImage) {
          setPreview(`${API_URL}/uploads/profiles/${userData.profileImage}`);
        }
      } catch (err) {
        localStorage.removeItem("token");
        setUser(null);
      }
    };

    fetchUser();
  }, [token]);

  // 🔴 HANDLE IMAGE SELECTION
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setProfileFile(file);
    setPreview(URL.createObjectURL(file));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      // 🔴 MUST USE FORMDATA
      const formData = new FormData();
      formData.append("name", name);
      formData.append("email", email);
      formData.append("age", age);

      if (password) {
        formData.append("password", password);
      }

      if (profileFile) {
        formData.append("profile", profileFile); // MUST MATCH MULTER
      }

      const res = await axios.put(
        `${API_URL}/user/update-user`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(res.data.data);
      setEditMode(false);
      setPassword("");
      setProfileFile(null);

      alert("Profile updated successfully");
    } catch (err) {
      alert(err.response?.data?.message || "Update failed");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <button
          onClick={() => navigate("/login")}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg"
        >
          Login
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center px-4">
      <div className="bg-white w-full max-w-md rounded-xl shadow-md p-8">
        
        {/* 🖼 PROFILE IMAGE */}
        <div className="flex justify-center mb-6">
          {preview ? (
            <img
              src={preview}
              alt="Profile"
              className="w-24 h-24 rounded-full object-cover border"
            />
          ) : (
            <div className="w-24 h-24 rounded-full bg-blue-600 flex items-center justify-center text-white text-3xl font-bold">
              {user.name?.charAt(0)}
            </div>
          )}
        </div>

        {!editMode ? (
          <>
            {/* VIEW MODE */}
            <div className="text-center mb-6">
              <h2 className="text-2xl font-semibold">{user.name}</h2>
              <p className="text-gray-500">{user.email}</p>
              <p className="text-gray-500">Age: {user.age}</p>
              <p className="text-gray-500">Total Posts:{user.postCount}</p>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setEditMode(true)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700"
              >
                Edit Profile
              </button>

              <button
                onClick={handleLogout}
                className="w-full bg-red-500 text-white py-3 rounded-lg hover:bg-red-600"
              >
                Logout
              </button>
            </div>
            <div>
              <h1 className="mt-10 text-2xl bg-amber-400 text-center rounded-2xl ">Your Posts</h1>
              {
                user.posts.map((post)=>{
                  return(
                    <div key={post._id} className="flex flex-col gap-2">
                    <h1 className="text-bold text-xl ">{post.title}</h1>
                    {post.image &&(
                      <img
                       className="w-80 rounded-xl my-3"
                      src={`${API_URL}/uploads/postImages/${post.image}`} />
                    )}
                    <h1 className="text-lg">{post.content}</h1>
                    </div>
                  )
                })
              }
            </div>
          </>
        ) : (
          <>
            {/* EDIT MODE */}
            <form onSubmit={handleUpdate} className="flex flex-col gap-4">

              {/* 🔴 PROFILE IMAGE INPUT */}
              <input
                type="file"
                accept="image/*"
                onChange={handleImageChange}
                className="border rounded-lg px-4 py-2"
              />

              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Name"
                className="border rounded-lg px-4 py-2"
              />

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                className="border rounded-lg px-4 py-2"
              />

              <input
                type="number"
                value={age}
                onChange={(e) => setAge(e.target.value)}
                placeholder="Age"
                className="border rounded-lg px-4 py-2"
              />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="New Password (optional)"
                className="border rounded-lg px-4 py-2"
              />

              <div className="flex gap-3">
                <button
                  type="submit"
                  className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700"
                >
                  Save Changes
                </button>

                <button
                  type="button"
                  onClick={() => setEditMode(false)}
                  className="w-full bg-gray-300 py-3 rounded-lg"
                >
                  Cancel
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
};

export default Users;
