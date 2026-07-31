import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { FaEnvelope, FaLock } from "react-icons/fa";

function DonorLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = (e) => {
    e.preventDefault();

    // Frontend only
    navigate("/donor");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50">
      <form
        onSubmit={handleLogin}
        className="bg-white shadow-xl rounded-3xl p-8 w-full max-w-md"
      >
        <h1 className="text-4xl font-bold text-center text-green-700">
          🌱 Donor Login
        </h1>

        <p className="text-center text-gray-500 mt-2 mb-8">
          Continue your kindness journey.
        </p>

        <div className="mb-5">
          <label className="font-semibold block mb-2">
            Email
          </label>

          <div className="flex items-center border rounded-2xl p-4">
            <FaEnvelope className="text-green-600 mr-3" />

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="outline-none w-full"
              placeholder="Enter email"
              required
            />
          </div>
        </div>

        <div>
          <label className="font-semibold block mb-2">
            Password
          </label>

          <div className="flex items-center border rounded-2xl p-4">
            <FaLock className="text-green-600 mr-3" />

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              className="outline-none w-full"
              placeholder="Enter password"
              required
            />
          </div>
        </div>

        <button
          type="submit"
          className="w-full mt-8 bg-green-600 hover:bg-green-700 text-white py-4 rounded-2xl font-bold"
        >
          Login as Donor
        </button>
      </form>
    </div>
  );
}

export default DonorLogin;