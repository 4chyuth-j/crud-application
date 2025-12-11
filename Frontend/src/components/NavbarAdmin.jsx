import React from "react";
import defaultProfile from "../assets/defaultProfile.jpg";


const NavbarAdmin = ({ admin, handleLogout }) => {
  return (
    <nav className="w-full bg-white shadow p-4 flex justify-between items-center">
      <h1 className="text-xl font-semibold text-gray-800">
        Admin Dashboard
      </h1>

      <div className="flex items-center gap-4">
        <span className="text-gray-700 font-medium">
          {admin?.user?.name}
        </span>

        <img
          src={admin.user.profileImage?(`http://localhost:3000${admin.user.profileImage}`) :defaultProfile}
          alt="Admin"
          className="w-10 h-10 rounded-full object-cover border"
        />

        <button
          onClick={handleLogout}
          className="px-4 py-2 bg-gray-800 text-white rounded hover:bg-black"
        >
          Logout
        </button>
      </div>
    </nav>
  );
};

export default NavbarAdmin;
