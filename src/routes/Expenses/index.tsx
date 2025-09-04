import { createFileRoute, Link } from "@tanstack/react-router";
import { PlusCircle, TrendingDown } from "lucide-react";
import Layout from "../../components/Layout";
import ManangeFinanceCard from "@/components/ManageFinanceCard.tsx";
import TotalsCard from "@/components/TotalsCard.tsx";
import ExpenseTable from "@/components/ExpenseTable";
export const Route = createFileRoute("/Expenses/")({
  component: RouteComponent,
});

function RouteComponent() {
  const data = [
    {
      id: "1",
      description: "idk",
      category: "idk",
      amount: "200",
      date: "today",
    },
  ];
  return (
    <Layout>
      {/* Main Card */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        <TotalsCard type={"Exp"} />
        {/* Expenses CTA Card */}
        <ManangeFinanceCard type={"Exp"} />
      </div>
      <div className="px-5">
        <ExpenseTable data={data} />
      </div>
    </Layout>
  );
}
