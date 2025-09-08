import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";
import { Link } from "@tanstack/react-router";
import { useAuth } from "@/context/authcontext.tsx";
import { setStoredAccessToken } from "@/lib/authToken";
import { useNavigate } from "@tanstack/react-router";


interface AuthContextType {
  setUser: (user: any) => void; 
  setAccessToken: (token: string) => void;
}

const LoginForm = () => {
  const auth = useAuth() as AuthContextType;
  const { setUser, setAccessToken } = auth;
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: { email: string; password: string }) => {
      const res = await api.post("/auth/login", data, { withCredentials: true });
      return res.data;
    },
    onSuccess: (data) => {
      setUser(data.user);
      setAccessToken(data.accessToken);
      setStoredAccessToken(data.accessToken);
      navigate({ to: "/" });
    },
    onError: (err: any) => {
      console.error(err.response?.data?.message || err.message);
    },
  });

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate({ email, password });
  };

  return (
    <div className="min-h-screen flex bg-gray-200">
      {/* Left side welcome */}
      <div className="hidden md:flex w-1/2 bg-blue-600 text-white flex-col justify-center items-center p-16">
        <h1 className="text-5xl font-bold mb-6">Welcome Back!</h1>
        <p className="text-lg">
          Manage your finances easily and stay on top of your budget. Track your income, expenses, and savings all in one place.
        </p>
      </div>

      {/* Right side: login form */}
      <div className="flex w-full md:w-1/2 justify-center items-center p-12">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-md flex flex-col gap-8"
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center">Login</h2>

          <div className="flex flex-col gap-2">
            <label className="text-gray-800 font-semibold text-lg">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 text-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-800 font-semibold text-lg">Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-gray-900 text-lg"
            />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-xl font-bold text-lg transition"
          >
            {mutation.isPending ? "Logging in..." : "Login"}
          </button>

          <p className="text-center text-gray-700 text-lg">
            Don’t have an account?{" "}
            <Link to="/Register" className="text-blue-600 font-semibold hover:underline">
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default LoginForm;
