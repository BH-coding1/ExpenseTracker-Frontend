import { createFileRoute} from "@tanstack/react-router";
import Layout from "@/components/Layout.tsx";
import api from "@/lib/axios";
import TotalExpenseCard from "@/components/TotalExpenseCard";
import TotalIncomeCard from "@/components/TotalIncomeCard";
import BalanceCard from "@/components/BalanceCard";
import TotalSavingsCard from "@/components/TotalSavingsCard";
import StatCard from "@/components/StatCard";
import Table from "@/components/Table";
import { useNavigate } from "@tanstack/react-router";
import { useAuth } from "@/context/authcontext";
import { queryOptions,useSuspenseQuery } from "@tanstack/react-query";

interface AuthContextType {
  user: { id: string; email: string; name: string } | null;
}

interface StatsData {
  totalIncome: number;
  totalExpenses: number;
  totalSavings: number;
  balance: number;
}



const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth() as unknown as AuthContextType;
  const { user } = auth;
  const navigate = useNavigate();

  if (!user) {
    navigate({ to: "/Login" });
    return null;
  }

  return <>{children}</>;
};

export const Route = createFileRoute("/")({
  component:() =>{
    <ProtectedRoute>
      <App/>
    </ProtectedRoute>

  },
});
const fetchStats = async () => {
  const res = await api.get("/stats", { withCredentials: true });
  return res.data;
};

const StatsQueryOptions = () =>
  queryOptions({
    queryKey: ["stats"],
    queryFn: fetchStats,
  });

function App() {
  const { data } = useSuspenseQuery(StatsQueryOptions());

  const { totalIncome, totalExpenses, totalSavings, balance } = data as StatsData;

  return (
    <ProtectedRoute>
      <Layout>
        <div className="px-6 py-6">
          <h1 className="text-3xl font-semibold text-gray-800 text-center">
            Dashboard
          </h1>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6">
          <TotalIncomeCard total={totalIncome} />
          <TotalExpenseCard total={totalExpenses} />
          <TotalSavingsCard total={totalSavings} />
          <div className="lg:col-span-3 w-full">
            <BalanceCard
              total={balance}
              income={totalIncome}
              expense={totalExpenses}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 px-6 py-10">
          <StatCard
            income={totalIncome}
            expense={totalExpenses}
            savings={totalSavings}
          />
          <Table />
        </div>
      </Layout>
    </ProtectedRoute>
  );
}