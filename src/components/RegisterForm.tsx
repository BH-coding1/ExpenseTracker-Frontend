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

const RegisterForm = () => {
  const auth = useAuth() as AuthContextType; 
  const { setUser, setAccessToken } = auth;
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const mutation = useMutation({
    mutationFn: async (data: { name: string; email: string; password: string }) => {
      const res = await api.post("/auth/register", data, { withCredentials: true });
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
    mutation.mutate({ name, email, password });
  };

  return (
    <div className="min-h-screen flex bg-gray-200">
      {/* Left side */}
      <div className="hidden md:flex w-1/2 bg-green-600 text-white flex-col justify-center items-center p-16">
        <h1 className="text-5xl font-bold mb-6">Welcome!</h1>
        <p className="text-lg">
          Join us and start managing your finances effectively. Track income, expenses, and savings all in one convenient dashboard.
        </p>
      </div>

      {/* Right side: form */}
      <div className="flex w-full md:w-1/2 justify-center items-center p-12">
        <form
          onSubmit={handleSubmit}
          className="bg-white rounded-3xl shadow-2xl p-12 w-full max-w-md flex flex-col gap-8"
        >
          <h2 className="text-4xl font-bold text-gray-800 text-center">Register</h2>

          <div className="flex flex-col gap-2">
            <label className="text-gray-800 font-semibold text-lg">Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 text-lg"
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-gray-800 font-semibold text-lg">Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 text-lg"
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
              className="p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-900 text-lg"
            />
          </div>

          <button
            type="submit"
            disabled={mutation.isPending}
            className="bg-green-600 hover:bg-green-700 text-white py-4 rounded-xl font-bold text-lg transition"
          >
            {mutation.isPending ? "Registering..." : "Register"}
          </button>

          <p className="text-center text-gray-700 text-lg">
            Already have an account?{" "}
            <Link to="/Login" className="text-green-600 font-semibold hover:underline">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default RegisterForm;

