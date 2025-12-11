import { Routes, Route, Navigate } from "react-router-dom";
import { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";

import SignUpPage from "./pages/SignUpPage";
import LoginPage from "./pages/LoginPage";
import DashboardAdmin from "./pages/DashboardAdmin";
import DashboardUser from "./pages/DashboardUser";
import UserProfilePage from "./pages/UserProfilePage";
import { checkAuth } from "./features/auth/authThunk";

import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import AdminEditUser from "./pages/AdminEditUser";


//redirect authenticated users/admins to home page
const RedirectedAuthenticatedUser = ({ children }) => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);

  if (isAuthenticated && user?.role === "admin") {
    return <Navigate to="/adminDashboard" replace />;
  }

  if (isAuthenticated && user?.role === "user") {
    return <Navigate to="/" replace />;
  }

  return children;
};


//protect routes that require authentication
const AdminRoute = ({children})=>{
  const {isAuthenticated,user} = useSelector((state)=>state.auth);
  
  if(!isAuthenticated){
    return <Navigate to="/login" replace />;
  }
  
  if(user?.role!=="admin"){
    return <Navigate to="/" replace />
  }
  
  return children;
}


//protect routes that require authentication
const UserRoute = ({children})=>{
  const {isAuthenticated,user} = useSelector((state)=>state.auth);
   if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user?.role !== "user") {
    return <Navigate to="/adminDashboard" replace />;
  }

  return children;
}


function App() {

  const {isAuthenticated,user} = useSelector((state)=>state.auth);

  const dispatch = useDispatch();


  useEffect(() => {
    dispatch(checkAuth())
  }, [dispatch]);

  console.log("isAuthenticated", isAuthenticated);
  console.log("user", user);




  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1B3C53] to-[#636CCB] flex items-center justify-center">

      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>

        <Route path="/" element={
          <UserRoute>
            <DashboardUser />
          </UserRoute>
          } />

        <Route path="/profile" element={
          <UserRoute>
            <UserProfilePage />
          </UserRoute>
          } />

        <Route path="/adminDashboard" element={
            <AdminRoute>
              <DashboardAdmin />
            </AdminRoute>
         } />

        <Route path="/signup" element={
          <RedirectedAuthenticatedUser>
            <SignUpPage />
          </RedirectedAuthenticatedUser>
          } />

        <Route path="/login" element={
            <RedirectedAuthenticatedUser>
              <LoginPage />
            </RedirectedAuthenticatedUser>
         } />

         <Route path="/admin/edit-user/:userId" element={
          <AdminRoute>
            <AdminEditUser />
          </AdminRoute>
         } />


      </Routes>
    </div>
  )
}

export default App
