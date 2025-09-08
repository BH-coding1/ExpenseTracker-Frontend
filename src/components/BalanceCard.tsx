import { Wallet } from "lucide-react";

// Define the props interface
interface BalanceCardProps {
  total: number;
  income: number;
  expense: number;
}

const BalanceCard = ({ total, income, expense }: BalanceCardProps) => {
  return (
    <div className="rounded-2xl bg-purple-50 shadow-lg p-6 flex flex-col justify-between hover:shadow-xl transition">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-gray-500 font-semibold text-sm">Current Balance</h2>
          <p className="text-3xl font-bold text-purple-700 mt-1">${total}</p>
          <p className="text-gray-400 text-xs mt-1">Available funds</p>
        </div>
        <div className="w-12 h-12 rounded-full bg-purple-100 flex items-center justify-center">
          <Wallet className="w-6 h-6 text-purple-600" />
        </div>
      </div>

      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <div>
          <p>Income</p>
          <p className="font-semibold mt-1 text-green-600">${income}</p>
        </div>
        <div>
          <p>Expenses</p>
          <p className="font-semibold mt-1 text-red-600">${expense}</p>
        </div>
      </div>
    </div>
  );
};

export default BalanceCard;