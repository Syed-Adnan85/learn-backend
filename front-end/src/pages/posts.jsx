import React, { useEffect, useState } from "react";
import api from "../api/axios";
import { useNavigate } from "react-router-dom";
import {useDispatch,useSelector} from "react-redux"
import { getPosts, deletePost, likePost } from "../redux/features/postSlice";

const Posts = () => {
  // const [post, setPosts] = useState([]);
  const [showComments, setShowComments] = useState(false);
  const [selectedPost, setSelectedPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [commentText, setCommentText] = useState("");
  const dispatch =useDispatch()



 
  const navigate = useNavigate();
  const API_URL = "http://localhost:5000";
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const {posts, loading}=useSelector((state)=> state.posts)


  // ---------------- FETCH POSTS ----------------
  // const fetchPosts = async () => {
  //   try {
  //     const res = await api.get("/post/get");
  //     // setPosts(res.data);
  //   } catch (err) {
  //     console.log(err);
  //   }
  // };

  // ---------------- DELETE POST ----------------
  const deleteOwnPost = async (id) => {
   await dispatch(deletePost(id));
    
  };

  // ---------------- LIKE POST ----------------
  const likeuserPost = async (postId) => {
    try {
      await dispatch(likePost(postId));
      dispatch(getPosts())

    } catch {
      alert("Like failed");
    }
  };

  // ---------------- COMMENT FUNCTIONS ----------------
  const fetchComments = async (postId) => {
    try {
      const res = await api.get(`/comment/getcomment/${postId}`);
      setComments(res.data);
    } catch (err) {
      console.log(err);
    }
  };

  const openComments = (post) => {
    setSelectedPost(post);
    setShowComments(true);
    fetchComments(post._id);
  };

  const addComment = async () => {
    if (!commentText.trim()) return;

    try {
      const res = await api.post(
        `/comment/addcomment/${selectedPost._id}`,
        { text: commentText }
      );

      setComments((prev) => [res.data, ...prev]);
      setCommentText("");
    } catch {
      alert("Comment failed");
    }
  };

  // ---------------- AUTH CHECK ----------------
  const canModify = (post) => {
    if (!currentUser) return false;
    return post.author?._id === currentUser._id;
  };

  useEffect(() => {
    // fetchPosts();
      dispatch(getPosts())

  }, [dispatch]);

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8">Community Posts</h1>

        {loading ? (
        <div> loading...</div>
        ):(
 <div className="grid gap-6">
          {posts.map((post) => (
            <div
              key={post._id}
              className="bg-white p-6 rounded-xl shadow border"
            >
              {/* AUTHOR */}
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-full overflow-hidden bg-blue-500 flex items-center justify-center text-white font-semibold">
                  {post.author?.profileImage ? (
                    <img
                      src={`${API_URL}/uploads/profiles/${post.author.profileImage}`}
                      alt="author"
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    post.author?.name?.charAt(0)
                  )}
                </div>
                <p className="font-medium">{post.author?.name}</p>
              </div>

              {/* CONTENT */}
              <h2 className="text-xl font-semibold">{post.title}</h2>
              {post.image && (
                <img
                  className="w-80 rounded-xl my-3"
                  src={`${API_URL}/uploads/postImages/${post.image}`}
                  alt=""
                />
              )}
              <p className="text-gray-600">{post.content}</p>

              {/* ACTIONS */}
              <div className="flex items-center gap-3 mt-4">
                <button
                  onClick={() => likeuserPost(post._id)}
                  className={`px-4 py-2 rounded-lg text-sm ${
                    post.likes?.includes(currentUser?._id)
                      ? "bg-red-500 text-white"
                      : "bg-gray-200"
                  }`}
                >
                  ❤️ {post.likes?.length}
                </button>

                <button
                  onClick={() => openComments(post)}
                  className="px-4 py-2 rounded-lg bg-blue-100 text-blue-600 text-sm"
                >
                  💬 Comments
                </button>
              </div>

              {/* OWNER ACTIONS */}
              {canModify(post) && (
                <div className="flex gap-3 mt-3">
                  <button
                    onClick={() => navigate(`/edit-post/${post._id}`)}
                    className="px-4 py-2 bg-yellow-500 text-white rounded-lg"
                  >
                    Update
                  </button>
                  <button
                    onClick={() => deleteOwnPost(post._id)}
                    className="px-4 py-2 bg-red-500 text-white rounded-lg"
                  >
                    Delete
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>
        )
        }

       
      </div>

      {/* ---------------- COMMENT MODAL ---------------- */}
      {showComments && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center z-50">
          <div className="bg-white w-full max-w-md rounded-xl p-5">
            <div className="flex justify-between mb-3">
              <h3 className="font-semibold">Comments</h3>
              <button onClick={() => setShowComments(false)}>❌</button>
            </div>

            <div className="max-h-60 overflow-y-auto space-y-3">
              {comments.length === 0 && (
                <p className="text-center text-gray-400 text-sm">
                  No comments yet
                </p>
              )}

              {comments.map((c) => (
                <div key={c._id} className="bg-gray-100 p-2 rounded">
               <div className="flex items-center gap-2">
  <img
    src={
      c.user?.profileImage
        ? `http://localhost:5000/uploads/profiles/${c.user.profileImage}`
        : "/default-avatar.png"
    }
    className="w-8 h-8 rounded-full object-cover"
  />
  <div>
    <p className="text-sm font-medium">{c.user?.name}</p>
    <p className="text-sm text-gray-600">{c.text}</p>
  </div>
</div>
                </div>
              ))}
            </div>

            <div className="mt-4 flex gap-2">
              <input
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Write a comment..."
                className="flex-1 border rounded-lg px-3 py-2 text-sm"
              />
              <button
                onClick={addComment}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg"
              >
                Send
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Posts;
