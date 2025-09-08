import { PlusCircle, TrendingUp, TrendingDown, PiggyBank } from "lucide-react";
import { fetchStats } from "@/lib/fetchStats";
import { queryOptions,useSuspenseQuery } from "@tanstack/react-query";


const StatsQueryOptions = () =>
  queryOptions({
    queryKey: ["stats"],
    queryFn: () => fetchStats(),
    
  });

const TotalsCard = ({ type }: { type: "Inc" | "Exp" | "Sav" }) => {
  const { data } = useSuspenseQuery(StatsQueryOptions());

  
  const { totalIncome, totalExpenses, totalSavings } = data;

  // Decide styling & labels based on type
  let title, color, icon,total, subtext;

  if (type === "Inc") {
    total = totalIncome
    title = "Total Income";
    color = "green";
    icon = <TrendingUp className="w-5 h-5 text-green-600" />;
    subtext = "All-time Earnings";
  } else if (type === "Exp") {
    total = totalExpenses
    title = "Total Expense";
    color = "red";
    icon = <TrendingDown className="w-5 h-5 text-red-600" />;
    subtext = "All-time Deductions";
  } else if (type === "Sav") {
    total = totalSavings
    title = "Total Savings";
    color = "blue";
    icon = <PiggyBank className="w-5 h-5 text-blue-600" />;
    subtext = "All-time Saved";
  }

  return (
    <div className="rounded-2xl border border-gray-200 bg-white shadow-sm p-6 flex flex-col gap-4">
      {/* Header with icon */}
      <div className="flex items-center justify-between">
        <h2 className="text-gray-600 font-medium">{title}</h2>
        <div className={`w-10 h-10 rounded-full bg-${color}-100 flex items-center justify-center`}>
          {icon}
        </div>
      </div>

      {/* Main number */}
      <p className={`text-4xl font-bold text-${color}-600`}>${total}</p>

      {/* Subtext */}
      <div className="flex items-center gap-2 text-sm">
        <span className="text-gray-500">{subtext}</span>
      </div>
    </div>
  );
};

export default TotalsCard;