import React, { useState } from "react";
import axios from "axios";

export default function UserInfoForm() {
  const [formData, setFormData] = useState({
    age: "",
    gender: "",
    income: "",
  });
  const [loading, setLoading] = useState(false);
  const [responseMsg, setResponseMsg] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setResponseMsg("");

    try {
      // Replace with your endpoint
      const res = await axios.post("/api/user-data", formData);
      setResponseMsg("Data submitted successfully ✅");
    } catch (error) {
      console.error(error);
      setResponseMsg("Something went wrong ❌");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500">
      <form
        onSubmit={handleSubmit}
        className="bg-white/90 backdrop-blur-md shadow-2xl rounded-2xl p-8 w-full max-w-md space-y-6"
      >
        <h2 className="text-3xl font-bold text-center text-gray-800">
          User Information
        </h2>

        {/* Age */}
        <div className="flex flex-col">
          <label
            htmlFor="age"
            className="text-sm font-semibold text-gray-700 mb-1"
          >
            Age
          </label>
          <input
            type="number"
            name="age"
            id="age"
            placeholder="Enter your age"
            value={formData.age}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* Gender */}
        <div className="flex flex-col">
          <label
            htmlFor="gender"
            className="text-sm font-semibold text-gray-700 mb-1"
          >
            Gender
          </label>
          <select
            name="gender"
            id="gender"
            value={formData.gender}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          >
            <option value="" disabled>
              Select your gender
            </option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        {/* Income */}
        <div className="flex flex-col">
          <label
            htmlFor="income"
            className="text-sm font-semibold text-gray-700 mb-1"
          >
            Income
          </label>
          <input
            type="number"
            name="income"
            id="income"
            placeholder="Enter your income"
            value={formData.income}
            onChange={handleChange}
            className="p-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            required
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-gradient-to-r from-indigo-500 to-purple-500 text-white font-bold py-3 rounded-xl shadow-md hover:scale-105 transition-transform duration-200 disabled:opacity-50"
        >
          {loading ? "Submitting..." : "Submit"}
        </button>

        {responseMsg && (
          <p className="text-center text-sm font-medium text-gray-700">
            {responseMsg}
          </p>
        )}
      </form>
    </div>
  );
}
