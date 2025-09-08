import { createFileRoute } from "@tanstack/react-router";
import Layout from "../../components/Layout";
import ManageFinanceCard from "@/components/ManageFinanceCard.tsx";
import TotalsCard from "@/components/TotalsCard.tsx";
import ExpenseTable from "@/components/ExpenseTable";
import { useAuth } from "@/context/authcontext.tsx";
import { useNavigate } from "@tanstack/react-router";
import api from "@/lib/axios.ts";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";

// ProtectedRoute wrapper
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate({ to: "/login" });
    return null;
  }

  return <>{children}</>;
};

// Fetch expenses
const fetchExpenses = async () => {
  const res = await api.get("/expense", { withCredentials: true });
  return res.data;
};

// Query options
const expenseQueryOptions = () =>
  queryOptions({
    queryKey: ["expenses"],
    queryFn: () => fetchExpenses(),
  });

// Expenses route component
function RouteComponent() {
  const { data: expenses } = useSuspenseQuery(expenseQueryOptions());

  return (
    
    <Layout>
      {/* Main Card */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        <TotalsCard type={"Exp"} />
        <ManageFinanceCard type={"Exp"} />
      </div>

      {/* Expense table */}
      <div className="px-5 mt-6">
        <ExpenseTable data={expenses} />
      </div>
    </Layout>
  );
}

// Route definition
export const Route = createFileRoute("/Expenses/")({
  component: () => (
    <ProtectedRoute>
      <RouteComponent />
    </ProtectedRoute>
  ),
});