import { Pencil, Trash2 } from "lucide-react";

type Income = {
  id: number;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = {
  data: Income[];
};

const IncomeTable = ({ data }: Props) => {
  return (
    <div className="overflow-x-auto mt-8 bg-white rounded-3xl shadow-lg p-4 mb-5">
  <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Incomes</h2>

  <div className="max-h-[400px] overflow-y-auto"> {/* 👈 limit height + scroll */}
    <table className="table  w-full text-gray-900 text-sm sm:text-base">
      <thead className="sticky top-0 bg-white shadow-sm z-10"> {/* 👈 keep header fixed */}
        <tr>
          <th className="text-gray-900">ID</th>
          <th className="text-gray-900">Description</th>
          <th className="hidden sm:table-cell text-gray-900">Category</th>
          <th className="text-gray-900">Amount</th>
          <th className="hidden md:table-cell text-gray-900">Date</th>
          <th className="text-gray-900"></th>
        </tr>
      </thead>

      <tbody>
        {data.map((income) => (
          <tr key={income.id} className="text-xs sm:text-sm md:text-base">
            <td>{income.id}</td>
            <td className="max-w-[120px] truncate">{income.description}</td>
            <td className="hidden sm:table-cell">{income.category}</td>
            <td className="text-green-600 font-medium">${income.amount}</td>
            <td className="hidden md:table-cell">{income.date}</td>
            <td className="flex flex-wrap gap-2">
              <button className="btn btn-xs sm:btn-sm flex items-center gap-1">
                <Pencil className="w-4 h-4" />
                <span className="hidden sm:inline">Edit</span>
              </button>
              <button className="btn btn-xs sm:btn-sm bg-red-600 border-none text-white flex items-center gap-1">
                <Trash2 className="w-4 h-4" />
                <span className="hidden sm:inline">Delete</span>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
  );
};

export default IncomeTable;
