import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { toast } from "react-toastify";
import { Loader } from "lucide-react";

import UserNavbar from "../components/UserNavbar";
import { uploadProfileImage, updateProfile } from "../features/auth/authThunk";

import defaultProfile from "../assets/defaultProfile.jpg"; 

const UserProfilePage = () => {
  const dispatch = useDispatch();
  const { user, loading } = useSelector((state) => state.auth);

  const [isEditing, setIsEditing] = useState(false);
  const [name, setName] = useState("");
  const [personalInfo, setPersonalInfo] = useState("");
  const [imagePreview, setImagePreview] = useState(null);

  // ✅ Load user data into form
  useEffect(() => {
    if (user) {
      setName(user.name || "");
      setPersonalInfo(user.personalInfo || "");
    }
  }, [user]);

  // ✅ IMAGE UPLOAD + PREVIEW + RE-UPLOAD
  const handleImageSelect = (e) => {
    const file = e.target.files[0];
    if (!file) return;

   
    if (file.size > 2 * 1024 * 1024) {
      toast.error("Image must be under 2MB");
      return;
    }

    const allowedTypes = ["image/jpeg", "image/png", "image/webp"];
    if (!allowedTypes.includes(file.type)) {
      toast.error("Only JPG, PNG, or WEBP allowed");
      return;
    }

    
    setImagePreview(URL.createObjectURL(file));

    // Upload instantly
    const formData = new FormData();
    formData.append("image", file);

    dispatch(uploadProfileImage(formData))
      .unwrap()
      .then(() => {
        toast.success("Profile image updated");
        setImagePreview(null); // reset preview → show DB image
      })
      .catch((err) => toast.error(err));
  };

  // ✅ SAVE NAME + PERSONAL INFO
  const handleSave = async () => {
    if (!name.trim()) {
      toast.error("Name cannot be empty");
      return;
    }

    try {
      await dispatch(
        updateProfile({ name, personalInfo })
      ).unwrap();

      toast.success("Profile updated successfully");
      setIsEditing(false);
    } catch (error) {
      toast.error(error);
    }
  };

  return (
    <div className="min-h-screen w-full">
      
      <UserNavbar />

      <div className="max-w-3xl mx-auto mt-10 bg-white p-8 rounded-3xl shadow-xl">

        <h2 className="text-2xl font-bold text-[#3C467B] mb-6">
          My Profile
        </h2>

        {/* ✅ PROFILE IMAGE + RE-UPLOAD */}
        <div className="flex items-center gap-6 mb-8">

          <img
            src={
              imagePreview
                ? imagePreview
                : user?.profileImage
                ? `http://localhost:3000${user.profileImage}`
                : defaultProfile
            }
            alt="profile"
            className="w-28 h-28 rounded-full object-cover border"
          />

          <label className="cursor-pointer bg-[#6E8CFB] text-white px-5 py-2 rounded-lg shadow hover:bg-[#636CCB]">
            Change Image
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleImageSelect}
            />
          </label>
        </div>

        {/* ✅ NAME */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-[#3C467B]">
            Name
          </label>
          <input
            type="text"
            value={name}
            disabled={!isEditing}
            onChange={(e) => setName(e.target.value)}
            className="w-full border p-3 rounded disabled:bg-gray-100"
          />
        </div>

        {/* ✅ EMAIL (READ ONLY) */}
        <div className="mb-4">
          <label className="block text-sm font-medium mb-1 text-[#3C467B]">
            Email
          </label>
          <input
            type="email"
            value={user?.email || ""}
            disabled
            className="w-full border p-3 rounded bg-gray-100"
          />
        </div>

        {/* ✅ PERSONAL INFO */}
        <div className="mb-6">
          <label className="block text-sm font-medium mb-1 text-[#3C467B]">
            Personal Info
          </label>
          <textarea
            rows="4"
            value={personalInfo}
            disabled={!isEditing}
            onChange={(e) => setPersonalInfo(e.target.value)}
            className="w-full border p-3 rounded disabled:bg-gray-100"
          />
        </div>

        {/* ✅ BUTTONS */}
        <div className="flex justify-end gap-4">

          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="bg-[#6E8CFB] text-white px-6 py-2 rounded hover:bg-[#636CCB]"
            >
              Edit
            </button>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(false)}
                className="bg-gray-400 text-white px-6 py-2 rounded"
              >
                Cancel
              </button>

              <button
                onClick={handleSave}
                disabled={loading}
                className="bg-green-500 text-white px-6 py-2 rounded"
              >
                {loading ? <Loader className="animate-spin" /> : "Save"}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UserProfilePage;
