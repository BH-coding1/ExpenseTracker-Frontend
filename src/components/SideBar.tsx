import { createFileRoute, Link } from "@tanstack/react-router";
import {
  LayoutDashboard,
  HandCoins,
  BanknoteArrowUp,
  BanknoteArrowDown,
} from "lucide-react";

const SideBar = () => {
  return (
    <div className="drawer-side bg-white shadow-xl flex flex-col justify-between">
      <label htmlFor="my-drawer-2" className="drawer-overlay"></label>

      {/* User section */}
      <div className="p-4 flex items-center gap-3 border-b">
        <div className="w-10 h-10 rounded-full bg-blue-200 flex items-center justify-center text-blue-700 font-semibold">
          U
        </div>
        <p className="font-semibold text-gray-800">Username</p>
      </div>

      {/* Nav links */}
      <ul className="menu p-4 w-64 flex-1 text-black">
        <li className=" mb-4 hover:bg-gray-100 transition-colors">
          <Link to="/">
            <LayoutDashboard className="w-5 h-5" /> Dashboard
          </Link>
        </li>
        <li className="mb-4 hover:bg-gray-100 transition-colors">
          <Link to="/income">
            <BanknoteArrowUp className="w-5 h-5" /> Income
          </Link>
        </li>
        <li className="mb-4 hover:bg-gray-100 transition-colors">
          <Link to="/expenses">
            <BanknoteArrowDown className="w-5 h-5" /> Expenses
          </Link>
        </li>
        <li className="mb-4 hover:bg-gray-100 transition-colors">
          <Link to="/savings">
            <HandCoins className="w-5 h-5" /> Savings
          </Link>
        </li>
      </ul>

      {/* Logout */}
      <div className="p-4 border-t">
        <button className="btn w-full">Logout</button>
      </div>
    </div>
  );
};

export default SideBar;
