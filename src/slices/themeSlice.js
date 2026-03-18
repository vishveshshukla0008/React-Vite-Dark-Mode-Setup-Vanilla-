import { createSlice } from "@reduxjs/toolkit";

const themeSlice = createSlice({
    name: "themes",
    initialState: {
        theme: localStorage.getItem("theme") || "light",
    },
    reducers: {
        toggleTheme: (state) => {
            state.theme === "light" ? state.theme = "dark" : state.theme = "light";
        }
    }
})


export const { toggleTheme } = themeSlice.actions;
export default themeSlice.reducer;