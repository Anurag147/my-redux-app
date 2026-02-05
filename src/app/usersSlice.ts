import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { User } from "../models/User";

interface UsersState{
    allUsers: User[];
}

const initialState: UsersState={
    allUsers: [],
};

export const fetchusers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");
    const data = await response.json();
    return data as User[];
  }
);

export const UsersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {
    setUsers: (state, action) => {
      state.allUsers = action.payload;
    },
    addNewUser: (state, action) => {
      state.allUsers.push(action.payload);
    },
    removeUser: (state, action) => {
      state.allUsers = state.allUsers.filter((user) => user.id !== action.payload);
    },
    updateUser: (state, action) => {
      const index = state.allUsers.findIndex((user) => user.id === action.payload.id);
      if (index !== -1) {
        state.allUsers[index] = action.payload;
      }
    }
  },
    extraReducers: (builder) => {
        builder.addCase(fetchusers.fulfilled, (state, action) => {
            state.allUsers = action.payload;
        });
    }
});

export const { setUsers, addNewUser, removeUser, updateUser } = UsersSlice.actions;
export default UsersSlice.reducer;

