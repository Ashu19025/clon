import { useEffect, useState } from "react";
import Navbar from "../components/Navbar";
import PostCard from "../components/PostCard";
import { useAuth } from "../context/AuthContext";
import { subscribePosts } from "../services/firebase";

const Profile = () => {
  const { user } = useAuth();
  const [userPosts, setUserPosts] = useState([]);

  useEffect(() => {
    const unsubscribe = subscribePosts((allPosts) => {
      // Filter posts by logged-in user
      const filtered = allPosts.filter((post) => post.user === user.email);
      setUserPosts(filtered);
    });
    return () => unsubscribe();
  }, [user]);

  return (
    <div>
      <Navbar />
      <div className="max-w-2xl mx-auto mt-6">
        <div className="bg-white p-4 rounded-lg shadow mb-6">
          <h1 className="text-2xl font-bold mb-2">{user.email}</h1>
          <p className="text-gray-500">Welcome to your profile!</p>
        </div>

        <h2 className="text-xl font-bold mb-4">Your Tweets</h2>
        {userPosts.length === 0 ? (
          <p>No tweets yet.</p>
        ) : (
          userPosts.map((post) => <PostCard key={post.id} post={post} />)
        )}
      </div>
    </div>
  );
};

export default Profile;
