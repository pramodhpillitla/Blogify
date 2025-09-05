import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    status: false, // boolean!
    userData: null
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        login: (state, action) => {
            state.status = true; // logged in
            state.userData = action.payload.userData;
        },
        logout: (state) => {
            state.status = false; // logged out
            state.userData = null;
        }
    }
});

export const { login, logout } = authSlice.actions;
export default authSlice.reducer;
