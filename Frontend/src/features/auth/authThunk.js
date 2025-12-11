import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance.js"

export const loginUser = createAsyncThunk(
    "auth/login",
    async (data,thunkAPI) => {
        try {
            const res = await axiosInstance.post("/auth/login",data);
            return res.data.user;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error Logging In");
        }
    }
)

export const signupUser = createAsyncThunk(
    "auth/signup",
    async (data,thunkAPI) => {
        try {
            const res = await axiosInstance.post('/auth/signup',data);
            return res.data.user;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error Signing Up");
        }
    }
)

export const checkAuth = createAsyncThunk(
    "auth/check",
    async (_,thunkAPI)=>{
        try {
            const res = await axiosInstance.get("/auth/check-auth")
            return res.data.user;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error while checking auth");
        }
    }
)

export const logoutUser = createAsyncThunk(
    "auth/logout",
    async (_,thunkAPI)=>{
        try {
            await axiosInstance.post("/auth/logout");
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error in Logging Out");
        }
    }
)

export const updateProfile = createAsyncThunk(
    'auth/update-profile',
    async (formData,thunkAPI) => {
        try {
            const res = await axiosInstance.put('/user/update',formData);
            return res.data.user;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error in updating the user profile info");
        }
        
    }
)

export const uploadProfileImage = createAsyncThunk(
    "auth/uploadProfileImage",
    async (formData,thunkAPI) => {
       try {
         const res = await axiosInstance.put("/user/upload-image",formData,{
            headers:{"Content-Type":"multipart/form-data"},
            withCredentials:true,
         });

         return res.data.user;
       } catch (error) {
             return thunkAPI.rejectWithValue(error.response.data.message || "Error in uploading the profile Image");
       } 
        
    }
)