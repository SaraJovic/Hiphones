import { configureStore, combineReducers } from "@reduxjs/toolkit";
import {persistStore, persistReducer} from "redux-persist";
import { apiSlice } from "./slices/apiSlice.js";
import cartSliceReducer from "./slices/cartSlice.js";

import AsyncStorage from "@react-native-async-storage/async-storage";
import authReducer from "./slices/authSlice.js";


const persistConfig = {
    key:"root",
    storage:AsyncStorage,
    whitelist:["auth","cart"],
};

const rootReducer = combineReducers({
    [apiSlice.reducerPath]:apiSlice.reducer,
    auth:authReducer,
    cart:cartSliceReducer,
});

const persistedReducer=persistReducer(persistConfig,rootReducer);

const store=configureStore({
    reducer:persistedReducer,
    middleware:(getDefaultMiddleware)=>getDefaultMiddleware({
        serializableCheck:{
            ignoredActions: [
                "persist/PERSIST",
                "persist/REHYDRATE",
                "persist/REGISTER",
            ],
        },
    }).concat(apiSlice.middleware),
    devTools:true,
});

export const persistor=persistStore(store);

export default store;