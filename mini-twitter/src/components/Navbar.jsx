import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <nav className="bg-white shadow p-4 flex justify-between items-center">
      <Link to="/" className="font-bold text-xl">
        Mini Twitter
      </Link>

      <div className="flex items-center space-x-4">
        <Link to="/feed" className="hover:text-blue-500">
          Feed
        </Link>
        <Link to="/profile" className="hover:text-blue-500">
          Profile
        </Link>
        <Link to="/chat" className="hover:text-blue-500">
          Chat
        </Link>
        <Link to="/billing" className="hover:text-blue-500">
          Billing
        </Link>
        {user && (
          <button
            onClick={handleLogout}
            className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
          >
            Logout
          </button>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
