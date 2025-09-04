"use client";

import React, { useState, useEffect } from "react";
import { Shield, Users, Sun, Moon } from "lucide-react";

const LoginPage = ({
  onLogin = (role) => console.log("onLogin not provided", role),
  isDarkMode = false,
  toggleDarkMode = () => console.log("toggleDarkMode not provided"),
}: {
  onLogin?: (role: "police" | "family", data?: { emailOrId: string; password: string; fullName?: string }) => void;
  isDarkMode?: boolean;
  toggleDarkMode?: () => void;
}) => {
  type Role = "police" | "family";
  const [selectedRole, setSelectedRole] = useState<Role>("family");
  const [isRegister, setIsRegister] = useState(false);
  const [formData, setFormData] = useState({
    fullName: "",
    emailOrId: "",
    password: "",
    confirmPassword: "",
  });
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (isRegister && formData.password !== formData.confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (typeof onLogin === "function") {
      const data = {
        emailOrId: formData.emailOrId,
        password: formData.password,
        fullName: isRegister && selectedRole === "family" ? formData.fullName : undefined,
      };
      onLogin(selectedRole, data);
    } else {
      console.error("onLogin is not a function");
      setError("Login functionality is not available");
    }
  };

  useEffect(() => {
    console.log("onLogin prop:", onLogin); // Debug
  }, [onLogin]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-100 dark:bg-slate-900 p-4 transition-colors duration-300">
     

      <div className="w-full max-w-md">
        {/* Header */}
        <div className="text-center mb-8">
          <Shield className="mx-auto h-12 w-12 text-blue-600 dark:text-blue-400" />
          <h1 className="mt-4 text-3xl font-extrabold text-gray-900 dark:text-white">
            SafeYatri
          </h1>
          <p className="mt-2 text-sm text-gray-600 dark:text-gray-300">
            Secure. Aware. Safe.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-lg">
          <h2 className="text-xl font-bold text-center text-gray-800 dark:text-gray-100 mb-6">
            {isRegister ? "Create an Account" : "Sign In"}
          </h2>

          {error && <p className="text-red-500 text-center mb-4">{error}</p>}

          {/* Role selection */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <button
              onClick={() => setSelectedRole("family")}
              className={`flex items-center justify-center p-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedRole === "family"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-200"
              }`}
            >
              <Users className="mr-2 h-5 w-5" /> Family
            </button>
            <button
              onClick={() => setSelectedRole("police")}
              className={`flex items-center justify-center p-3 rounded-lg font-semibold transition-all duration-200 ${
                selectedRole === "police"
                  ? "bg-blue-600 text-white shadow-md"
                  : "bg-gray-200 dark:bg-slate-700 text-gray-700 dark:text-gray-200"
              }`}
            >
              <Shield className="mr-2 h-5 w-5" /> Police
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit}>
            <div className="space-y-4">
              {isRegister && selectedRole === "family" && (
                <input
                  type="text"
                  name="fullName"
                  placeholder="Full Name"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              )}
              <input
                type="text"
                name="emailOrId"
                placeholder={selectedRole === "police" ? "Region" : "Family Token"}
                value={formData.emailOrId}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleInputChange}
                required
                className="w-full px-4 py-3 bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
              {isRegister && (
                <input
                  type="password"
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleInputChange}
                  required
                  className="w-full px-4 py-3 bg-gray-100 dark:bg-slate-700 text-gray-800 dark:text-gray-200 border border-gray-200 dark:border-slate-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
                />
              )}
            </div>

            <button
              type="submit"
              className="w-full mt-6 py-3 px-4 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-lg transition-transform transform hover:scale-105"
            >
              {isRegister ? "Register" : "Login"}
            </button>
          </form>

          <div className="text-center mt-6">
            <button
              onClick={() => setIsRegister(!isRegister)}
              className="text-sm font-medium text-blue-600 dark:text-blue-400 hover:underline"
            >
              {isRegister ? "Already have an account? Sign In" : "Don't have an account? Register"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;