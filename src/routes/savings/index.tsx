import { createFileRoute } from "@tanstack/react-router";
import ManageFinanceCard from "@/components/ManageFinanceCard.tsx";
import Layout from "../../components/Layout.tsx";
import SavingsTable from "@/components/SavingsTable.tsx";
import TotalsCard from "@/components/TotalsCard.tsx";
import { useAuth } from "@/context/authcontext.tsx";
import { useNavigate } from "@tanstack/react-router";
import { queryOptions, useSuspenseQuery } from "@tanstack/react-query";
import api from "@/lib/axios.ts";
const ProtectedRoute = ({ children }: { children: React.ReactNode }) => {
  const { user } = useAuth();
  const navigate = useNavigate();

  if (!user) {
    navigate({ to: "/login" });
    return null;
  }

  return <>{children}</>;
};



// Fetch savings  data
const fetchSavings = async () => {
  const res = await api.get("/savings", { withCredentials: true });
  return res.data;
};


const savingsQueryOptions = () =>
  queryOptions({
    queryKey: ["savings"],
    queryFn: () => fetchSavings(),
  });


function RouteComponent() {
  const {data:savings} = useSuspenseQuery(savingsQueryOptions())
  

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        <TotalsCard type={"Sav"} />
        <ManageFinanceCard type={"Sav"} />
      </div>
      <div className="px-5 mt-6">
        <SavingsTable data={savings} />
      </div>
    </Layout>
  );
}

export const Route = createFileRoute("/savings/")({
  component: () => (
    <ProtectedRoute>
      <RouteComponent />
    </ProtectedRoute>
  ),
});