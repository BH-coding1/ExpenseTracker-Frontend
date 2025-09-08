import { Link } from "@tanstack/react-router";
import { LayoutDashboard, HandCoins, BanknoteArrowUp, BanknoteArrowDown } from "lucide-react";
import { useAuth } from "@/context/authcontext";

interface AuthContextType {
  user: { id: string; name: string } | null;
  setUser: (user: { id: string; name: string } | null) => void;
  accessToken: string | null;
  setAccessToken: (token: string | null) => void;
  logout: () => void;
}

const SideBar = () => {
  const auth = useAuth() as unknown as AuthContextType;
  const { user, logout } = auth;

  return (
    <>
      {user && (
        <div className="drawer-side bg-white shadow-xl flex flex-col justify-between">
          <label htmlFor="my-drawer-2" className="drawer-overlay"></label>
          <div className="p-4 flex items-center gap-3 border-b">
            <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-semibold">
              {user?.name?.slice(0, 1) || "U"}
            </div>
            <p className="font-semibold text-gray-800">{user?.name || ""}</p>
          </div>
          <ul className="menu p-4 w-64 flex-1 text-black">
            <li className="mb-4 hover:bg-gray-100 transition-colors">
              <Link to="/">
                <LayoutDashboard className="w-5 h-5" /> Dashboard
              </Link>
            </li>
            <li className="mb-4 hover:bg-gray-100 transition-colors">
              <Link to="/Income">
                <BanknoteArrowUp className="w-5 h-5" /> Income
              </Link>
            </li>
            <li className="mb-4 hover:bg-gray-100 transition-colors">
              <Link to="/Expenses">
                <BanknoteArrowDown className="w-5 h-5" /> Expenses
              </Link>
            </li>
            <li className="mb-4 hover:bg-gray-100 transition-colors">
              <Link to="/savings">
                <HandCoins className="w-5 h-5" /> Savings
              </Link>
            </li>
          </ul>
          <div className="p-4 border-t">
            <button onClick={() => logout()} className="btn w-full" aria-label="Logout">
              Logout
            </button>
          </div>
        </div>
      )}
    </>
  );
};

export default SideBar;