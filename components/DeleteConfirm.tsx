"use client";
import React from "react";

interface DeleteConfirmProps {
  onCancel: () => void;
  onConfirm: () => void;
}

const DeleteConfirm: React.FC<DeleteConfirmProps> = ({ onCancel, onConfirm }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg w-80 text-black">
        <h2 className="text-lg font-bold mb-4">Confirm Delete</h2>
        <p>Are you sure you want to delete this user?</p>
        <div className="flex justify-end space-x-2 mt-4">
          <button
            className="px-4 py-2 border rounded"
            onClick={onCancel}
          >
            Cancel
          </button>
          <button
            className="px-4 py-2 bg-red-500 text-white rounded"
            onClick={onConfirm}
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteConfirm;
