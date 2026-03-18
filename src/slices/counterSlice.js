import { createSlice } from "@reduxjs/toolkit";

export const counterSlice = createSlice({
    name: "Counter",
    initialState: {
        count: 0
    }, reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1
        },
        incrementByValue: (state, action) => {
            state.count += action.payload
        }
    }
})

export const { decrement, increment, incrementByValue } = counterSlice.actions; // to use in app
export default counterSlice.reducer; // to give access to store 