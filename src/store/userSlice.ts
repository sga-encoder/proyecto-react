import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { User } from "../models/Pages/Management/Users/User";
import { LocalStorageProvider } from "../storage/LocalStorageProvider";

import { UserState } from "../models/store/userSlice";

const storage = new LocalStorageProvider();

const storedUser = storage.getItem("user");

const initialState: UserState = {
    user: storedUser ? JSON.parse(storedUser) : null,
};

const userSlice = createSlice({
    name: "user",
    initialState,
    reducers: {
        setUser: (state: UserState, action: PayloadAction<User | null>) => {
            state.user = action.payload;

            if (action.payload) {
                storage.setItem("user", JSON.stringify(action.payload));
            } else {
                storage.removeItem("user");
            }
        },
        clearUser: (state: UserState) => {
            state.user = null;
            storage.removeItem("user");
        },
    },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;



