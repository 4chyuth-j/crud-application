import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";


import { logoutUser } from "../features/auth/authThunk.js";
import { toast } from "react-toastify";


import {
  fetchUsers,
  searchUsers,
  deleteUserByAdmin,
} from "../features/users/usersThunk.js";

import NavbarAdmin from "../components/NavbarAdmin";
import defaultProfile from "../assets/defaultProfile.jpg";

const DashboardAdmin = () => {
  const dispatch = useDispatch();

  const admin = useSelector((state) => state.auth);
  const users = useSelector((state) => state.users.list);
  const loading = useSelector((state) => state.users.loading);

  const [searchQuery, setSearchQuery] = useState("");

  const navigate = useNavigate();

  // Fetch users on load
  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  // Filter search
  const handleSearch = () => {
    dispatch(searchUsers(searchQuery)); // pass query to thunk
  };


  const handleDelete = (id) => {
    toast(
      ({ closeToast }) => (
        <div className="flex flex-col gap-3">
          <p className="font-medium">Are you sure you want to delete this user?</p>

          <div className="flex justify-end gap-3">
            <button
              onClick={() => {
                dispatch(deleteUserByAdmin(id));
                toast.success("User deleted");
                closeToast();
              }}
              className="px-3 py-1 bg-red-600 text-white rounded"
            >
              Yes
            </button>

            <button
              onClick={closeToast}
              className="px-3 py-1 bg-gray-300 text-gray-800 rounded"
            >
              No
            </button>
          </div>
        </div>
      ),
      { autoClose: false }
    );
  };

  const handleLogout = async () => {
    try {
      await dispatch(logoutUser()).unwrap();
      toast.success("Logout successfull");
    } catch (error) {
      toast.error(error);
    }

  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* NAVBAR */}
      <NavbarAdmin admin={admin} handleLogout={handleLogout} />

      <div className="max-w-6xl mx-auto p-4 mt-6 bg-white shadow rounded-lg">
        {/* SEARCH BAR */}
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center space-x-2">
            <input
              type="text"
              placeholder="Search users by name..."
              className="px-4 py-2 border rounded w-72 shadow-sm focus:ring focus:ring-blue-200"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />

            <button
              onClick={handleSearch}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
            >
              Search
            </button>
          </div>

          <span className="text-gray-600 text-sm">
            {users.length} users found
          </span>
        </div>


        {/* USER TABLE */}
        {loading ? (
          <p className="text-center text-gray-500">Loading users...</p>
        ) : (
          <table className="w-full border-collapse shadow-sm">
            <thead>
              <tr className="bg-gray-100 text-left border-b">
                <th className="p-3">Profile</th>
                <th className="p-3">Name</th>
                <th className="p-3">Email</th>
                <th className="p-3 text-center">Actions</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user) => (
                <tr
                  key={user._id}
                  className="border-b hover:bg-gray-50 transition"
                >
                  <td className="p-3">
                    <img
                      src={user.profileImage ? (`http://localhost:3000${user.profileImage}`) : defaultProfile}
                      alt="Profile"
                      className="w-12 h-12 rounded-full object-cover border"
                    />
                  </td>

                  <td className="p-3 font-medium">{user.name}</td>

                  <td className="p-3 text-gray-600">{user.email}</td>

                  <td className="p-3 text-center space-x-2">
                    {/* EDIT BUTTON */}
                    <button
                      onClick={() =>
                        navigate(`/admin/edit-user/${user._id}`)
                      }
                      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Edit
                    </button>

                    {/* DELETE BUTTON */}
                    <button
                      onClick={() => handleDelete(user._id)}
                      className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="4" className="p-4 text-center text-gray-500">
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
};

export default DashboardAdmin;
