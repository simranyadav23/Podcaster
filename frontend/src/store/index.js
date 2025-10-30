import {configureStore } from "@reduxjs/toolkit";
import authReducer from"./auth";
import playerReducer from "./player";
const store = configureStore({
    reducer: {
        auth: authReducer,
        player: playerReducer,
    },
    devTools: true
});

export default store;