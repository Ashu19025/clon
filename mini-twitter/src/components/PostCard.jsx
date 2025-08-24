const PostCard = () => {
    return (
       <div className="bg-white rounded-lg shadow p-4 mb-4">
      <div className="flex justify-between items-center mb-2">
        <h3 className="font-bold">{post.user}</h3>
        <span className="text-gray-500 text-sm">{new Date(post.timestamp).toLocaleString()}</span>
      </div>
      <p className="text-gray-700">{post.text}</p>
      <div className="flex mt-2 space-x-4 text-gray-500">
        <button>Like</button>
        <button>Comment</button>
        <button>Share</button>
      </div>
    </div>
    );
}

export default PostCard;