import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    username: '',
    email: '',
    password: '',
};

const registrationFormSlice = createSlice({
    name: 'registrationForm',
    initialState,
    reducers: {
        updateUsername: (state, action) => { state.username = action.payload; },
        updateEmail: (state, action) => { state.email = action.payload; },
        updatePassword: (state, action) => { state.password = action.payload; },
        resetRegistrationForm: (state) => initialState,
    },
})

export const { updateUsername, updateEmail, updatePassword, resetRegistrationForm } = registrationFormSlice.actions;
export default registrationFormSlice.reducer;