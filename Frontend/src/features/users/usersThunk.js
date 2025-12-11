import { createAsyncThunk } from "@reduxjs/toolkit";
import axiosInstance from "../../api/axiosInstance";

export const fetchUsers = createAsyncThunk(
    "users/fetch",
    async (_,thunkAPI) => {
        try {
            const res = await axiosInstance.get('/admin/users');
            return res.data.users;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error in fetching users");
        }
        
    }
);

export const searchUsers = createAsyncThunk(
    "users/searchUsers",
    async (searchQuery,thunkAPI) => {
        try {
            const res = await axiosInstance.get(`/admin/search?query=${searchQuery}`);
            return res.data.users;
        } catch (error) {
            return thunkAPI.rejectWithValue(error.response.data.message || "Error in searching the user");
        }
    }
)


export const fetchUserById = createAsyncThunk(
  "users/fetchOne",
  async (id, thunkAPI) => {
    try {
      const res = await axiosInstance.get(`admin/user/${id}`);
      return res.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  }
);


export const updateUserByAdmin = createAsyncThunk(
  "users/update",
  async ({ id, data }, thunkAPI) => {
    try {
      const res = await axiosInstance.put(`admin/update/${id}`, data);
      return res.data.user;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  }
);

export const deleteUserByAdmin = createAsyncThunk(
  "users/delete",
  async (id, thunkAPI) => {
    try {
      await axiosInstance.delete(`admin/delete/${id}`);
      return id;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response.data.message);
    }
  }
);