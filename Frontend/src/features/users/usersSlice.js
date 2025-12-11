import { createSlice } from "@reduxjs/toolkit";

import { deleteUserByAdmin, fetchUserById, fetchUsers, searchUsers } from "./usersThunk";



const initialState = {
    list: [],
    loading: false,
    error: null,
    selectedUser: null
};

const usersSlice = createSlice({
    name: "useres",
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder

            //fetching users
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
                state.error = null;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //searching users
            .addCase(searchUsers.pending, (state) => {
                state.loading = true;
            })
            .addCase(searchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.list = action.payload;
            })
            .addCase(searchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })

            //fetching a  single user for editing 
            .addCase(fetchUserById.pending,(state)=>{
                state.loading = true;
            })
            .addCase(fetchUserById.fulfilled, (state, action) => {
                state.selectedUser = action.payload;
                state.loading = false;
            })
            .addCase(fetchUserById.rejected,(state,action)=>{
                state.loading = false;
                state.error = action.payload;
            })

            //deleting the user
            .addCase(deleteUserByAdmin.fulfilled, (state,action)=>{
                state.list = state.list.filter((u)=>u._id!==action.payload);
            });

    }
});

export default usersSlice.reducer;