import { createFileRoute, Link } from "@tanstack/react-router";
import ManangeFinanceCard from "@/components/ManageFinanceCard.tsx";
import Layout from "../../components/Layout.tsx";
import IncomeTable from "@/components/IncomeTable.tsx";

export const Route = createFileRoute("/Income/")({
  component: RouteComponent,
});
import TotalsCard from "@/components/TotalsCard.tsx";
const data = [{id:'1',description:'idk',category:'idk',amount:'200',date:'today'},
  {id:'1',description:'idk',category:'idk',amount:'200',date:'today'},
{id:'1',description:'idk',category:'idk',amount:'200',date:'today'},
{id:'1',description:'idk',category:'idk',amount:'200',date:'today'},
{id:'1',description:'idk',category:'idk',amount:'200',date:'today'},
{id:'1',description:'idk',category:'idk',amount:'200',date:'today'}]
function RouteComponent() {
  return (
    <Layout>
      {/* Main Card */}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 px-6 mt-6">
        {/* Total Income Card */}
        <TotalsCard type={'Inc'}/>

        {/* Income CTA Card */}
        <ManangeFinanceCard type={'Inc'}/>
      </div>
      <div className='px-5'>
        <IncomeTable data={data}/>
      </div>
      
    </Layout>
  );
}
