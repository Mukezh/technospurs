"use client";
import React, { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addUser, updateUser } from "../redux/userSlice";
import statesData from "@/data/states.json";
import { config } from "@/data/config";

interface User {
  id: string;
  name: string;
  email: string;
  linkedin: string;
  gender: string;
  address: {
    line1: string;
    line2: string;
    state: string;
    city: string;
    pin: string;
  };
}

interface UserFormProps {
  onClose: () => void;
  editUser?: User | null;
}

const UserForm: React.FC<UserFormProps> = ({ onClose, editUser }) => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    linkedin: "",
    gender: "",
    address: {
      line1: "",
      line2: "",
      state: "",
      city: "",
      pin: "",
    },
  });
  type FormErrors = {
    [key: string]: string;
  };

  const [errors, setErrors] = useState<FormErrors>({});
  const [cities, setCities] = useState<string[]>([]);

  useEffect(() => {
    if (editUser) {
      setFormData(editUser);
      const stateObj = statesData.find(
        (s) => s.state === editUser.address.state
      );
      setCities(stateObj ? stateObj.cities : []);
    }
  }, [editUser]);

  const validate = () => {
    const newErrors: FormErrors = {};
    if (!formData.name.trim())
      newErrors.name = "Name is required.";
    else if (formData.name.length < config.nameMin || formData.name.length > config.nameMax)
      newErrors.name = `Name must be ${config.nameMin}–${config.nameMax} characters.`;

    if (!formData.address.line1.trim())
      newErrors.line1 = "Address Line 1 is required.";

    if (!formData.email.trim())
      newErrors.email = "Email is required.";
    else if (!/\S+@\S+\.\S+/.test(formData.email))
      newErrors.email = "Invalid email format.";

    if (!formData.linkedin.trim())
      newErrors.linkedin = "LinkedIn URL is required.";
    else if (!/^https?:\/\/(www\.)?linkedin\.com\/.+$/.test(formData.linkedin))
      newErrors.linkedin = "Must be a valid LinkedIn URL.";

    if (!formData.gender) newErrors.gender = "Gender is required.";
    if (!formData.address.state)
      newErrors.state = "State is required.";
    if (!formData.address.city)
      newErrors.city = "City is required.";
    if (!/^\d{6}$/.test(formData.address.pin))
      newErrors.pin = "PIN must be 6 digits.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    if (editUser) {
      dispatch(updateUser({ ...formData, id: editUser.id }));
    } else {
      dispatch(addUser({ ...formData, id: Date.now().toString() }));
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center">
      <div className="bg-white p-6 rounded shadow-lg w-96">
        <h2 className="text-lg text-black font-bold mb-4">
          {editUser ? "Edit User" : "Add User"}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-3 text-black">
          <div>
            <label>Name</label>
            <input
              type="text"
              className="border w-full px-2 py-1"
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name}</p>
            )}
          </div>

          <div>
            <label>Email</label>
            <input
              type="email"
              className="border w-full px-2 py-1"
              value={formData.email}
              onChange={(e) =>
                setFormData({ ...formData, email: e.target.value })
              }
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email}</p>
            )}
          </div>

          <div>
            <label>LinkedIn URL</label>
            <input
              type="text"
              className="border w-full px-2 py-1"
              value={formData.linkedin}
              onChange={(e) =>
                setFormData({ ...formData, linkedin: e.target.value })
              }
            />
            {errors.linkedin && (
              <p className="text-red-500 text-sm">{errors.linkedin}</p>
            )}
          </div>

          <div>
            <label>Gender</label>
            <select
              className="border w-full px-2 py-1"
              value={formData.gender}
              onChange={(e) =>
                setFormData({ ...formData, gender: e.target.value })
              }
            >
              <option value="">Select</option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
            {errors.gender && (
              <p className="text-red-500 text-sm">{errors.gender}</p>
            )}
          </div>

          {/* Address */}
          <div>
            <label>Address Line 1</label>
            <input
              type="text"
              className="border w-full px-2 py-1"
              value={formData.address.line1}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, line1: e.target.value },
                })
              }
            />
          </div>

          <div>
            <label>Address Line 2</label>
            <input
              type="text"
              className="border w-full px-2 py-1"
              value={formData.address.line2}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, line2: e.target.value },
                })
              }
            />
          </div>

          <div>
            <label>State</label>
            <select
              className="border w-full px-2 py-1"
              value={formData.address.state}
              onChange={(e) => {
                const state = e.target.value;
                const stateObj = statesData.find((s) => s.state === state);
                setCities(stateObj ? stateObj.cities : []);
                setFormData({
                  ...formData,
                  address: { ...formData.address, state, city: "" },
                });
              }}
            >
              <option value="">Select</option>
              {statesData.map((s) => (
                <option key={s.state} value={s.state}>
                  {s.state}
                </option>
              ))}
            </select>
            {errors.state && (
              <p className="text-red-500 text-sm">{errors.state}</p>
            )}
          </div>

          <div>
            <label>City</label>
            <select
              className="border w-full px-2 py-1"
              value={formData.address.city}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, city: e.target.value },
                })
              }
              disabled={!formData.address.state}
            >
              <option value="">Select</option>
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
            {errors.city && (
              <p className="text-red-500 text-sm">{errors.city}</p>
            )}
          </div>

          <div>
            <label>PIN</label>
            <input
              type="text"
              className="border w-full px-2 py-1"
              value={formData.address.pin}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  address: { ...formData.address, pin: e.target.value },
                })
              }
            />
            {errors.pin && (
              <p className="text-red-500 text-sm">{errors.pin}</p>
            )}
          </div>

          <div className="flex justify-end space-x-2 mt-4">
            <button
              type="button"
              className="px-4 py-2 border rounded"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-500 text-white rounded"
            >
              {editUser ? "Update" : "Add"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
