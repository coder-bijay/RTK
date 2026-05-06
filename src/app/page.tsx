"use client";

import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "@/hooks/storeHooks";
import { fetchUsers } from "./store/features/users/usersSlice";

const UsersPage = () => {
  const dispatch = useAppDispatch();
  const { data, loading, error } = useAppSelector((state) => state.getUsers);

  useEffect(() => {
    dispatch(fetchUsers());
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Users</h1>

      {data.map((user) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default UsersPage;
