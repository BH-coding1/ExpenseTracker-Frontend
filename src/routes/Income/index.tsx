import { createFileRoute } from "@tanstack/react-router";
import Layout from "@/components/Layout.tsx";
import ManageFinanceCard from "@/components/ManageFinanceCard.tsx";
import TotalsCard from "@/components/TotalsCard.tsx";
import IncomeTable from "@/components/IncomeTable.tsx";
import api from "@/lib/axios.ts";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import { useAuth } from "@/context/authcontext.tsx";
import { useNavigate } from "@tanstack/react-router";

interface AuthContextType {
  user: { id: string; email: string; name: string } | null;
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

const fetchIncome = async () => {
  const res = await api.get("/income", { withCredentials: true });
  return res.data;
};

const incomeQueryOptions = () =>
  queryOptions({
    queryKey: ["income"],
    queryFn: () => fetchIncome(),
  });

function RouteComponent() {
  const { data: income } = useSuspenseQuery(incomeQueryOptions());

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        <TotalsCard type="Inc" />
        <ManageFinanceCard type="Inc" />
      </div>
      <div className="px-5">
        <IncomeTable data={income} />
      </div>
    </Layout>
  );
}

export const Route = createFileRoute("/Income/")({
  component: () => (
    <ProtectedRoute>
      <RouteComponent />
    </ProtectedRoute>
  ),
});