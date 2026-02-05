import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "./app/store";
import { fetchusers } from "./app/usersSlice";

 const UserDetails = () => {
  const allUsers = useAppSelector((state) => state.users.allUsers);
  const dispatch = useAppDispatch();
  useEffect (() => {
    dispatch(fetchusers());
  }, []);
  return (
    // Display user details
    <div>
      <h2>User Details</h2>
      <ul>
        {allUsers && allUsers.map((user) => (
          <li key={user.id}>
            {user.name} - {user.email}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserDetails;