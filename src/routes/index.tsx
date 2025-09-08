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
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/context/authcontext";
import { fetchStats } from "@/lib/fetchStats";
import { queryOptions,useSuspenseQuery } from "@tanstack/react-query";


const StatsQueryOptions = () =>
  queryOptions({
    queryKey: ["stats"],
    queryFn: () => fetchStats(),
    
  });


const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  // If user is not authenticated, redirect to login
  if (!user) {
    navigate({ to: "/login" });
    return null; 
  }

  
  return <>{children}</>;
};


export const Route = createFileRoute("/")({
  component: App,
});


function App() {
  const { data } = useSuspenseQuery(StatsQueryOptions());

    
  const { totalIncome, totalExpenses, totalSavings,balance } = data;
  return (
    
  <ProtectedRoute>
    <Layout>
      <div className="px-6 py-6">
        <h1 className="text-3xl font-semibold text-gray-800 text-center">
          Dashboard
        </h1>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
        <TotalIncomeCard total={totalIncome}/>
        <TotalExpenseCard total={totalExpenses}/>
        <TotalSavingsCard total={totalSavings}/>
        <div className="lg:col-span-3 w-full">
          <BalanceCard total={balance} income={totalIncome} expense={totalExpenses}/>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 py-10">
        <StatCard income={totalIncome} expense={totalExpenses} savings={totalSavings}/>
        <Table />
      </div>
    </Layout>
    </ProtectedRoute>
  );
}
