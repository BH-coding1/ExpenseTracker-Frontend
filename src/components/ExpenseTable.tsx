import { Pencil, Trash2 } from "lucide-react";
type Expense = {
  id: number;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = {
  data: Expense[];
};
const ExpenseTable = ({data}:Props) => {

  return (
    <div className="overflow-x-auto mt-8 bg-white rounded-3xl shadow-lg p-4">
      <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Expenses</h2>

      <div className="max-h-[400px] overflow-y-auto">
        <table className="table w-full text-gray-900 text-sm sm:text-base">
          <thead className="sticky top-0 bg-white shadow-sm z-10">
            <tr>
              <th className=" text-gray-900">ID</th>
              <th className=" text-gray-900">Description</th>
              <th className="hidden sm:table-cell text-gray-900">Category</th>
              <th className=" text-gray-900">Amount</th>
              <th className="hidden md:table-cell text-gray-900">Date</th>
              <th></th>
            </tr>
          </thead>

          <tbody>
            {data.map((expense) => (
              <tr key={expense.id}>
                <td>{expense.id}</td>
                <td className="max-w-[120px] truncate">{expense.description}</td>
                <td className="hidden sm:table-cell">{expense.category}</td>
                <td className="text-red-600 font-medium">-${expense.amount}</td>
                <td className="hidden md:table-cell">{expense.date}</td>
                <td className="flex flex-wrap gap-2">
                  <button className="btn btn-xs sm:btn-sm flex items-center gap-1">
                    <Pencil className="w-4 h-4" /> Edit
                  </button>
                  <button className="btn btn-xs sm:btn-sm bg-red-600 text-white border-none flex items-center gap-1">
                    <Trash2 className="w-4 h-4" /> Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

     );
}
 
export default ExpenseTable;