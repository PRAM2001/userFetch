import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  fetchUsers,
  selectAllUsers,
  selectUsersStatus,
  selectUsersError,
  selectUsersCount,
} from "./usersSlice";


export default function UsersList() {
  const dispatch = useDispatch();
  const users = useSelector(selectAllUsers);
  const status = useSelector(selectUsersStatus);
  const error = useSelector(selectUsersError);
  const count = useSelector(selectUsersCount);

  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchUsers());
    }
  }, [status, dispatch]);

  const handleReload = () => {
    dispatch(fetchUsers());
  };

  return (
    <div className="users-card">
      <header className="users-header">
        <h2>Users</h2>
        <div className="users-controls">
          <span className="total">
            Total Users: <strong>{count}</strong>
          </span>
          <button onClick={handleReload} className="btn">
            Reload Users
          </button>
        </div>
      </header>

      {status === "loading" && <p className="info">Loading users…</p>}
      {status === "failed" && <p className="error">Error: {error}</p>}

      {status === "succeeded" && users.length === 0 && (
        <p className="info">No users found.</p>
      )}

      {status === "succeeded" && users.length > 0 && (
        <ul className="users-list">
          {users.map((u) => (
            <li key={u.id} className="user-item">
              <div className="avatar">
                {u.name
                  .split(" ")
                  .map((n) => n[0])
                  .slice(0, 2)
                  .join("")}
              </div>
              <div className="user-meta">
                <div className="name">{u.name}</div>
                <div className="email">{u.email}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
