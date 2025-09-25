import { configureStore } from "@reduxjs/toolkit";
import students from "../slice/student.slice"
import form from "../slice/form.slice"
const store = configureStore({
    reducer: {
        totalStudents: students,
        form: form,
    }
});
export default store;