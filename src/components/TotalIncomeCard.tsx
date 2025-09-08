import { TrendingUp } from "lucide-react";
interface TotalIncomeCardProps {
  total: number;
}

const TotalIncomeCard = ({total}:TotalIncomeCardProps) => {
  
  return (
    <div className="rounded-2xl bg-green-50 shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-500 font-semibold text-sm">Total Income</h2>
          <p className="text-3xl font-bold text-green-700 mt-1">${total}</p>
          <p className="text-gray-400 text-xs mt-1">All-time earnings</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-green-100 flex items-center justify-center">
          <TrendingUp className="w-6 h-6 text-green-600" />
        </div>
      </div>
    </div>
  );
};

export default TotalIncomeCard;