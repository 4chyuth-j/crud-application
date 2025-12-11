/* eslint-disable react-hooks/set-state-in-effect */

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import { fetchUserById, updateUserByAdmin } from "../features/users/usersThunk.js";
import defaultProfile from "../assets/defaultProfile.jpg";

const AdminEditUser = () => {
    const { userId } = useParams();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const selectedUser = useSelector((state) => state.users.selectedUser);


    const loading = useSelector((state) => state.users.loading);

    const [name, setName] = useState("");
    const [personalInfo, setPersonalInfo] = useState("");

    // Load the user info on mount
    useEffect(() => {
        dispatch(fetchUserById(userId));
    }, [dispatch, userId]);

    // When selectedUser loads, populate fields
    useEffect(() => {

        if (selectedUser) {
            setName(selectedUser.name);
            setPersonalInfo(selectedUser.personalInfo || "");
        }
    }, [selectedUser]);

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await dispatch(
                updateUserByAdmin({
                    id: userId,
                    data: {
                        name: name ? name : selectedUser.name,
                        personalInfo: personalInfo ? personalInfo : selectedUser.personalInfo,
                    },
                })
            ).unwrap();

            
            

            toast.success("update successfull");
            setTimeout(() => {
                navigate(-1);
            }, 500);
        } catch (error) {
            toast.error(error);
        }
    };

    if (loading || !selectedUser) {
        return (
            <div className="p-10 text-center text-gray-600">
                Loading user details...
            </div>
        );
    }

    return (
    <div className="flex justify-center mt-10 px-4">
        <div className="w-full max-w-4xl bg-white shadow-lg rounded-xl p-10">

            <h2 className="text-3xl font-semibold mb-10 text-center">
                Edit User
            </h2>

            {/* MAIN FLEX LAYOUT */}
            <div className="flex gap-10">

                {/* LEFT SIDE – PROFILE IMAGE */}
                <div className="flex flex-col items-center w-1/3">
                    <img
                        src={
                            selectedUser.profileImage
                                ? `http://localhost:3000${selectedUser.profileImage}`
                                : defaultProfile
                        }
                        alt="User"
                        className="w-40 h-40 rounded-full border object-cover shadow"
                    />

                    <p className="mt-4 text-gray-600">Profile Picture</p>
                </div>

                {/* RIGHT SIDE – FORM */}
                <div className="w-2/3">
                    <form onSubmit={handleSubmit} className="space-y-6">

                        {/* NAME */}
                        <div>
                            <label className="block font-medium mb-2 text-lg">Name</label>
                            <input
                                type="text"
                                className="w-full px-4 py-3 text-lg border rounded-lg focus:ring focus:ring-blue-200"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                required
                            />
                        </div>

                        {/* PERSONAL INFO */}
                        <div>
                            <label className="block font-medium mb-2 text-lg">
                                Personal Info
                            </label>
                            <textarea
                                className="w-full px-4 py-3 text-lg h-40 border rounded-lg focus:ring focus:ring-blue-200"
                                value={personalInfo}
                                onChange={(e) => setPersonalInfo(e.target.value)}
                                required
                            ></textarea>
                        </div>

                        {/* BUTTONS */}
                        <div className="space-y-4 mt-6">
                            <button
                                type="submit"
                                className="w-full py-3 text-lg bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                            >
                                Update User
                            </button>

                            <button
                                onClick={() => navigate(-1)}
                                type="button"
                                className="w-full py-3 text-lg bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                            >
                                Cancel
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    </div>
);

};

export default AdminEditUser;
