import { fetchStats } from "@/lib/fetchStats";
import { queryOptions,useSuspenseQuery } from "@tanstack/react-query";




const SavingsCard = ({total}) => {
  
  
  return (
    <div className="rounded-2xl bg-blue-50 shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition">
      <div>
        <h2 className="text-gray-500 font-semibold text-sm">Total Savings</h2>
        <p className="text-3xl font-bold text-blue-700 mt-1">${total}</p>
        <p className="text-gray-400 text-xs mt-1">Current balance</p>
      </div>
      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <div>
          <p>Saved this month</p>
          <p className="font-semibold mt-1 text-blue-600">${total}</p>
        </div>
      </div>
    </div>
  );
};

export default SavingsCard;