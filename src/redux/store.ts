import { configureStore } from "@reduxjs/toolkit";
import salvedReducer from './savedSlice';

export const store = configureStore({
    reducer: {
        saved: salvedReducer,
    }
})

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;