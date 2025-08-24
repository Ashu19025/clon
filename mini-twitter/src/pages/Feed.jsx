import { useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import Navbar from "../components/Navbar";
import { fetchPosts, addPost } from "../services/firebase";
import { useAuth } from "../context/AuthContext";
import { subscribePosts } from "../services/firebase";

const Feed = () => {
  const { user } = useAuth();
  const [posts, setPosts] = useState([]);
  const [newPost, setNewPost] = useState("");


   useEffect(() => {
    // Subscribe to real-time updates
    const unsubscribe = subscribePosts((data) => {
      setPosts(data);
    });
    return () => unsubscribe(); // cleanup on unmount
  }, []);

  const loadPosts = async () => {
    const data = await fetchPosts();
    setPosts(data);
  };

    useEffect(() => {
    loadPosts();
     }, []);

    const handlePost = () =>{
        if(!newPost) return;
        const post = {user:"Ashish",content:newPost,timestamp:Date.now()};
        setPosts([post,...posts]);
        setNewPost("");
    }

      return (
    <div className="max-w-2xl mx-auto mt-6">
        <Navbar />
      {/* Post Input */}
      <div className="bg-white p-4 rounded-lg shadow mb-6">
        <textarea
          placeholder="What's happening?"
          className="w-full border rounded p-2 mb-2"
          value={newPost}
          onChange={(e) => setNewPost(e.target.value)}
        />
        <button
          onClick={handlePost}
          className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
        >
          Tweet
        </button>
      </div>

      {/* Feed */}
      {posts.map((post, index) => (
        <PostCard key={index} post={post} />
      ))}
    </div>
  );
}