import { createFileRoute } from "@tanstack/react-router";
import Layout from "../../components/Layout";
import ManageFinanceCard from "@/components/ManageFinanceCard.tsx";
import TotalsCard from "@/components/TotalsCard.tsx";
import ExpenseTable from "@/components/ExpenseTable";
import { useAuth } from "@/context/authcontext.tsx";
import { useNavigate } from "@tanstack/react-router";
import api from "@/lib/axios.ts";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

interface AuthContextType {
  user: { id: string; email: string; name: string } | null;
}

const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const auth = useAuth() as AuthContextType;
  const { user } = auth;
  const navigate = useNavigate();

  if (!user) {
    navigate({ to: "/Login" });
    return null;
  }

  return <>{children}</>;
};

const fetchExpenses = async () => {
  const res = await api.get("/expense", { withCredentials: true });
  return res.data;
};

const expenseQueryOptions = () =>
  queryOptions({
    queryKey: ["expenses"],
    queryFn: () => fetchExpenses(),
  });

function RouteComponent() {
  const { data: expenses } = useSuspenseQuery(expenseQueryOptions());

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        <TotalsCard type="Exp" />
        <ManageFinanceCard type="Exp" />
      </div>
      <div className="px-5 mt-6">
        <ExpenseTable data={expenses} />
      </div>
    </Layout>
  );
}

export const Route = createFileRoute("/Expenses/")({
  component: () => (
    <ProtectedRoute>
      <RouteComponent />
    </ProtectedRoute>
  ),
});