"use client";
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/redux/store";
import { deleteUser } from "@/redux/userSlice";
import { config } from "@/data/config";
import UserForm from "./UserForm";
import DeleteConfirm from "./DeleteConfirm";

const UserTable = () => {
  const users = useSelector((state: RootState) => state.users.list);
  const dispatch = useDispatch();

  const [showForm, setShowForm] = useState(false);
  const [editUser, setEditUser] = useState<User | null>(null);
  const [deleteUserId, setDeleteUserId] = useState<string | null>(null);
  const [expandedRow, setExpandedRow] = useState<string | null>(null);

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-xl font-bold">User List</h1>
        <button
          className="bg-blue-500 text-white px-4 py-2 rounded"
          onClick={() => {
            setEditUser(null);
            setShowForm(true);
          }}
        >
          + Add User
        </button>
      </div>

      <table className="w-full border  border-gray-300">
        <thead>
          <tr className="text-black bg-gray-100">
            <th className="border px-4 py-2">Name</th>
            <th className="border px-4 py-2">Email</th>
            <th className="border px-4 py-2">LinkedIn</th>
            <th className="border px-4 py-2">Gender</th>
            <th className="border px-4 py-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {users.length === 0 ? (
            <tr>
              <td colSpan={5} className="text-center py-4">
                No users yet.
              </td>
            </tr>
          ) : (
            users.map((user) => (
              <React.Fragment key={user.id}>
                <tr
                  className="cursor-pointer text-white hover:bg-gray-50 hover:text-black"
                  onClick={() =>
                    setExpandedRow(expandedRow === user.id ? null : user.id)
                  }
                >
                  <td className="border px-4 py-2">{user.name}</td>
                  <td className="border px-4 py-2">{user.email}</td>
                  <td className="border px-4 py-2">
                    <a
                      href={user.linkedin}
                      target="_blank"
                      className="text-blue-500 underline"
                    >
                      Profile
                    </a>
                  </td>
                  <td className="border px-4 py-2">{user.gender}</td>
                  <td className="border px-4 py-2">
                    {config.editable && (
                      <button
                        className="bg-yellow-400 px-2 py-1 rounded mr-2"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditUser(user);
                          setShowForm(true);
                        }}
                      >
                        Edit
                      </button>
                    )}
                    <button
                      className="bg-red-500 text-white px-2 py-1 rounded"
                      onClick={(e) => {
                        e.stopPropagation();
                        setDeleteUserId(user.id);
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
                {expandedRow === user.id && (
                  <tr>
                    <td colSpan={5} className="bg-gray-50 p-4 text-sm">
                      <p>
                        <strong>Address:</strong>
                      </p>
                      <p>{user.address.line1}</p>
                      <p>{user.address.line2}</p>
                      <p>
                        {user.address.city}, {user.address.state} -{" "}
                        {user.address.pin}
                      </p>
                    </td>
                  </tr>
                )}
              </React.Fragment>
            ))
          )}
        </tbody>
      </table>

      {showForm && (
        <UserForm
          onClose={() => setShowForm(false)}
          editUser={editUser}
        />
      )}
      {deleteUserId && (
        <DeleteConfirm
          onCancel={() => setDeleteUserId(null)}
          onConfirm={() => {
            dispatch(deleteUser(deleteUserId));
            setDeleteUserId(null);
          }}
        />
      )}
    </div>
  );
};

export default UserTable;
