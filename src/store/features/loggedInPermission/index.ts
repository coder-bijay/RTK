import { createSlice, PayloadAction } from "@reduxjs/toolkit";

const initialState = {
  name: "Logged In Permissions",
  permissions: [],
};

const loggedInPermissionSlice = createSlice({
  name: "loggedInPermission",
  initialState,
  reducers: {
    setLoggedInPermissions: (state, action: PayloadAction<any>) => {
      state.permissions = action.payload;
    },
  },
});

// Export actions and reducer
export default loggedInPermissionSlice.reducer;
export const { setLoggedInPermissions } = loggedInPermissionSlice.actions;
