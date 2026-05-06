"use client";

import { useGetUsersQuery } from "../store/features/users/usersApi";

const UsersPage = () => {
  const { data, isLoading, error, isFetching } = useGetUsersQuery();

  if (isLoading) return <p>Loading...</p>;

  if (error) return <p>Error loading users</p>;

  return (
    <div>
      <h1>Users</h1>
      {isFetching && <p>Refreshing...</p>}
      {data?.map((user) => (
        <div key={user.id}>
          <p>Name: {user.name}</p>
          <p>Email: {user.email}</p>
        </div>
      ))}
    </div>
  );
};

export default UsersPage;
