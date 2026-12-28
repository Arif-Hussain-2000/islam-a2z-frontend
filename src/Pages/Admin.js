import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Admin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      // First: Admin Login
      const adminResponse = await fetch(
        `${process.env.REACT_APP_API_URL}/api/auth/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ email, password }),
        }
      );

      const adminData = await adminResponse.json();

      if (adminResponse.ok) {
        const token = adminData.token;

        sessionStorage.setItem("adminToken", token);

        const meResponse = await fetch(
          `${process.env.REACT_APP_API_URL}/api/auth/me`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        if (meResponse.ok) {
          navigate("/admin/dashboard");
          return;
        }

        sessionStorage.removeItem("adminToken");
        sessionStorage.removeItem("userToken");
        console.log("Admin verification failed");
        return;
      }

      // Second: User Login
      if (adminResponse.status === 401) {
        const userResponse = await fetch(
          `${process.env.REACT_APP_API_URL}/api/users/login`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId: email,
              password,
            }),
          }
        );

        const userData = await userResponse.json();

        if (userResponse.ok) {
          sessionStorage.setItem("userToken", userData.token);
          navigate("/admin/dashboard");
        } else {
          console.log(userData.message || "Invalid User ID or password");
        }

        return;
      }

      console.log(adminData.message || "Login failed");
    } catch (error) {
      console.log("Login error:", error);
    }
  };

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#385d50] px-4 py-10 sm:px-6">

      {/* Background Gradient Effects */}
      <div className="absolute -left-32 -top-32 h-80 w-80 rounded-full bg-[#A8BBA3]/30 blur-[100px]" />

      <div className="absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#F7F4EA]/20 blur-[120px]" />

      <div className="absolute left-1/2 top-1/2 h-72 w-72 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#B87C4C]/10 blur-[100px]" />

      {/* Login Card */}
      <div className="relative z-10 w-full max-w-md rounded-3xl border border-white/20 bg-white/[0.12] p-7 shadow-[0_20px_60px_rgba(0,0,0,0.2)] backdrop-blur-2xl transition-all duration-300 sm:p-10">

        {/* Branding */}
        <div className="mb-9 text-center">
          <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 shadow-lg">
            <i className="bi bi-person text-3xl text-[#F9BF29]" />
          </div>

          <h1 className="text-3xl font-semibold tracking-wide text-white sm:text-4xl">
            Welcome Back!
          </h1>

          <p className="mt-2 text-sm text-white/65">
            Welcome to Islam A2Z
          </p>
        </div>

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-6">

          {/* User ID */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white/90">
              User ID <sup className="text-[#F9BF29]">*</sup>
            </label>

            <div className="relative">
              <i className="bi bi-person absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/60" />

              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your User ID"
                className="w-full rounded-xl border border-white/20 bg-white/[0.08] py-3 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-white/45 focus:border-[#F9BF29] focus:bg-white/[0.12] focus:ring-2 focus:ring-[#F9BF29]/20"
                required
              />
            </div>
          </div>

          {/* Password */}
          <div>
            <label className="mb-2 block text-sm font-medium text-white/90">
              Password <sup className="text-[#F9BF29]">*</sup>
            </label>

            <div className="relative">
              <i className="bi bi-lock absolute left-4 top-1/2 -translate-y-1/2 text-lg text-white/60" />

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-white/20 bg-white/[0.08] py-3 pl-12 pr-4 text-sm text-white outline-none transition placeholder:text-white/45 focus:border-[#F9BF29] focus:bg-white/[0.12] focus:ring-2 focus:ring-[#F9BF29]/20"
                required
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full rounded-xl bg-[#F9BF29] py-3.5 font-semibold text-[#385D50] shadow-lg shadow-black/10 transition duration-300 hover:-translate-y-0.5 hover:bg-[#eeb51e] hover:shadow-xl active:translate-y-0"
          >
            Sign in
            <i className="bi bi-arrow-right ml-2" />
          </button>

        </form>

        {/* Footer */}
        <div className="mt-8 border-t border-white/15 pt-5 text-center">
          <p className="text-xs tracking-wide text-white/50">
            © Islam A2Z. All rights reserved.
          </p>
        </div>

      </div>
    </div>
  );
};