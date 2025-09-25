import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Student } from "../action/StudentType";

const students = createSlice({
  name: "add",
  initialState: [
    { id: 1, name: "Lê Văn Cường", age: 15, grade: "10A2" },
    { id: 2, name: "Nguyễn Văn An", age: 16, grade: "10A1" },
    { id: 3, name: "Trần Thị Bình", age: 17, grade: "11B1" },
  ] as Student[],
  reducers: {
    addStudent: (state, action: PayloadAction<Student>) => {
      state.push(action.payload);
    },
  },
});
export const { addStudent } = students.actions;
export default students.reducer;
