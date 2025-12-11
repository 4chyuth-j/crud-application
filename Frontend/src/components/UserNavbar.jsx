import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { logoutUser } from "../features/auth/authThunk";
import { toast } from "react-toastify";

import defaultProfile from "../assets/defaultProfile.jpg"; 

const UserNavbar = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const { user } = useSelector((state) => state.auth);

  const handleLogout = async (e) => {
    e.preventDefault();

    try {
        await dispatch(logoutUser()).unwrap();
        toast.success("Logout successfull");
        navigate("/login");
    } catch (error) {
        toast.error(error);
    }
  };

  return (
    <nav className="w-full h-16 bg-white shadow-md flex items-center justify-between px-6 rounded-xl">
      
      {/* ✅ Logo / Title */}
      <Link to="/">
        <h1 className="text-xl font-bold text-[#3C467B]">
        User Dashboard
      </h1>
      </Link>
      

      {/* ✅ Right Side */}
      <div className="flex items-center gap-5">

        {/* ✅ Profile Link */}
        <Link to="/profile" className="flex items-center gap-2">
          <img
            src={user.profileImage?(`http://localhost:3000${user.profileImage}`) :defaultProfile}
            alt="profile"
            className="w-10 h-10 rounded-full object-cover border"
          />
          <span className="text-[#3C467B] font-semibold">
            {user?.name}
          </span>
        </Link>

        {/* ✅ Logout */}
        <button
          onClick={handleLogout}
          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
        >
          Logout
        </button>

      </div>
    </nav>
  );
}

export default UserNavbar