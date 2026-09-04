import {configureStore} from "@reduxjs/toolkit";
import  authSlice from "./authSlice";
import jobSlice from "./jobSlice";
import jobReducer from "./jobSlice";



const store = configureStore({
    reducer: {
        auth: authSlice,
        job:jobSlice,
        jobs:jobReducer
    },
});

export default store;