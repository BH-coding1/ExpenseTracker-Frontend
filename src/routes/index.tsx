import { createFileRoute, Link } from "@tanstack/react-router";
import Layout from "@/components/Layout.tsx";
import logo from "../logo.svg";
import TotalExpenseCard from "@/components/TotalExpenseCard";
import TotalIncomeCard from "@/components/TotalIncomeCard";
import BalanceCard from "@/components/BalanceCard";
import TotalSavingsCard from "@/components/TotalSavingsCard";
import StatCard from "@/components/StatCard";
import Table from "@/components/Table";
import {
  LayoutDashboard,
  HandCoins,
  BanknoteArrowUp,
  BanknoteArrowDown,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: App,
});

function App() {
  return (
    <Layout>
      <div className="px-6 py-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Dashboard
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        <TotalIncomeCard />
        <TotalExpenseCard />
        <TotalSavingsCard />
        <div className="lg:col-span-3 w-full">
          <BalanceCard />
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 py-10">
        <StatCard />
        <Table />
      </div>
    </Layout>
  );
}
