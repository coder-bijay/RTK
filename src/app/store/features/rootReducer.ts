import { combineReducers } from "@reduxjs/toolkit";
import getUsersSlice from "@/app/store/features/users/usersSlice";

const rootReducer = combineReducers({
  getUsers: getUsersSlice,
});

export default rootReducer;
