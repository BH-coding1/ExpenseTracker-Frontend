import { TrendingDown } from "lucide-react";

interface TotalExpenseCardProps {
  total: number;
}

const TotalExpenseCard = ({ total }: TotalExpenseCardProps) => {
  return (
    <div className="rounded-2xl bg-red-50 shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-500 font-semibold text-sm">Total Expenses</h2>
          <p className="text-3xl font-bold text-red-600 mt-1">${total}</p>
          <p className="text-gray-400 text-xs mt-1">All-time spending</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center">
          <TrendingDown className="w-6 h-6 text-red-600" />
        </div>
      </div>
    </div>
  );
};

export default TotalExpenseCard;