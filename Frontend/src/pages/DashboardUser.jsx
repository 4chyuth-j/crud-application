import { useSelector } from "react-redux";
import UserNavbar from "../components/UserNavbar";

const DashboardUser = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen w-full p-6">

      
      <UserNavbar />

      
      <div className="mt-10 bg-white p-8 rounded-3xl shadow-lg">

        
        <h2 className="text-2xl font-bold text-[#3C467B] mb-4">
          Welcome, {user?.name} 👋
        </h2>

        
        {user?.personalInfo === "" ? (
          <div className="bg-yellow-50 border border-yellow-400 text-yellow-800 p-4 rounded-lg">
            <p className="font-semibold">
              Your profile is incomplete!
            </p>
            <p className="text-sm mt-1">
              Please go to the navbar and click on <b>Profile</b> to
              update your personal information.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">

            
            <div className="bg-[#EEF1FF] p-6 rounded-xl shadow">
              <h3 className="font-bold text-[#3C467B]">Personal Info</h3>
              <p className="text-sm text-[#50589C] mt-2">
                {user.personalInfo}
              </p>
            </div>

            <div className="bg-[#F3F5FF] p-6 rounded-xl shadow">
              <h3 className="font-bold text-[#3C467B]">
                Account Status
              </h3>
              <p className="text-sm text-[#50589C] mt-2">
                Active User ✅
              </p>
            </div>

            <div className="bg-[#EEF1FF] p-6 rounded-xl shadow">
              <h3 className="font-bold text-[#3C467B]">
                Last Login
              </h3>
              <p className="text-sm text-[#50589C] mt-2">
                Just now
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default DashboardUser