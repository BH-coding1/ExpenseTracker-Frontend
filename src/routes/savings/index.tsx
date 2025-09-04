import { createFileRoute, Link } from "@tanstack/react-router";
import ManangeFinanceCard from "@/components/ManageFinanceCard.tsx";
import Layout from "../../components/Layout.tsx";
import SavingsTable from "@/components/SavingsTable.tsx";
import TotalsCard from "@/components/TotalsCard.tsx";
export const Route = createFileRoute("/savings/")({
  component: RouteComponent,
});

function RouteComponent() {
  const data = [{id:'1',description:'idk',category:'idk',amount:'200',date:'today'}]
  return (
    <Layout>
      {/* Main Card */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        {/* Total Income Card */}
        <TotalsCard type={"Sav"} />

        {/* Income CTA Card */}
        <ManangeFinanceCard type={"Sav"} />
      </div>
      <div className='px-5'>
        <SavingsTable data={data}/>
      </div>
    </Layout>
  );
}
