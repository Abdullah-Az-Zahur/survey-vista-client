import { useMemo, useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { Helmet } from "react-helmet-async";
import LoadingSpinner from "../../../components/Shared/LoadingSpinner";
import UserDataRow from "../../../components/Dashboard/TableRows/UserDataRow";
import useAxiosSecure from "../../../hooks/useAxiosSecure";

const ManageUsers = () => {
  const axiosSecure = useAxiosSecure();
  const [roleFilter, setRoleFilter] = useState("");
  const {
    data: users = [],
    isLoading,
    isError,
    error,
    refetch,
  } = useQuery({
    queryKey: ["users"],
    queryFn: async () => {
      const { data } = await axiosSecure.get("/users");
      return data;
    },
  });

  const filteredUsers = useMemo(
    () => users.filter((user) => !roleFilter || user.role === roleFilter),
    [users, roleFilter]
  );

  if (isLoading) return <LoadingSpinner />;

  return (
    <section>
      <Helmet><title>Manage users | Survey Vista</title></Helmet>
      <header className="dashboard-page-heading dashboard-heading-row">
        <div>
          <p className="eyebrow">Admin workspace</p>
          <h1>Manage users</h1>
          <p>{users.length} registered accounts</p>
        </div>
        <label className="role-filter">
          <span>Filter by role</span>
          <select
            className="filter-control"
            value={roleFilter}
            onChange={(event) => setRoleFilter(event.target.value)}
          >
            <option value="">All roles</option>
            <option value="user">User</option>
            <option value="surveyor">Surveyor</option>
            <option value="pro-user">Pro user</option>
            <option value="admin">Admin</option>
          </select>
        </label>
      </header>

      {isError ? (
        <div className="empty-state" role="alert">
          {error.response?.data?.message || "Unable to load users."}
        </div>
      ) : filteredUsers.length ? (
        <div className="table-scroll dashboard-card">
          <table className="data-table">
            <thead>
              <tr><th>Account</th><th>Role</th><th>Status</th><th>Manage</th></tr>
            </thead>
            <tbody>
              {filteredUsers.map((user) => (
                <UserDataRow key={user._id} user={user} refetch={refetch} />
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="empty-state">No users match the selected role.</div>
      )}
    </section>
  );
};

export default ManageUsers;
