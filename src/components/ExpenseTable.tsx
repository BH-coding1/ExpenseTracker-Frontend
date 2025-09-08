import { Pencil, Trash2 } from "lucide-react";
import EditExpenseModal from "./EditExpenseModal";
import { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import api from "@/lib/axios";
import { useQueryClient } from "@tanstack/react-query";
type Expense = {
  _id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = {
  data: Expense[];
};
const ExpenseTable = ({data}:Props) => {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const queryClient = useQueryClient()
  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/expense/delete/${id}`, { withCredentials: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });}

  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure?")) deleteMutation.mutate(id);
  };

  return (
    <>
        <div className="overflow-x-auto mt-8 bg-white rounded-3xl shadow-lg p-4 mb-5">
  <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Expenses</h2>

  <div className="max-h-[400px] overflow-y-auto"> {/* 👈 limit height + scroll */}
    <table className="table  w-full text-gray-900 text-sm sm:text-base">
      <thead className="sticky top-0 bg-white shadow-sm z-10"> {/* 👈 keep header fixed */}
        <tr>
        
          <th className="text-gray-900">Description</th>
          <th className="hidden sm:table-cell text-gray-900">Category</th>
          <th className="text-gray-900">Amount</th>
          <th className="hidden md:table-cell text-gray-900">Date</th>
          <th className="text-gray-900"></th>
        </tr>
      </thead>

      <tbody>
        {data.map((expense) => (
          <tr key={expense._id} className="text-xs sm:text-sm md:text-base">
            
            <td className="max-w-[120px] truncate">{expense.description}</td>
            <td className="hidden sm:table-cell">{expense.category}</td>
            <td className="text-green-600 font-medium">${expense.amount}</td>
            <td className="hidden md:table-cell">{new Date(expense.date).toDateString()}</td>
            <td className="flex flex-wrap gap-2">
              <button className="btn btn-xs sm:btn-sm flex items-center gap-1">
                <Pencil className="w-4 h-4" />
                <span onClick={()=>{setEditingExpense(expense)}} className="hidden sm:inline">Edit</span>
              </button>
              <button className="btn btn-xs sm:btn-sm bg-red-600 border-none text-white flex items-center gap-1">
                <Trash2 className="w-4 h-4" />
                <span onClick={()=>{handleDelete(expense._id)}}className="hidden sm:inline">Delete</span>
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
</div>
{editingExpense && (
        <EditExpenseModal
          expense={editingExpense}
          onClose={() => setEditingExpense(null)}
        />
      )}</>
     );
}
 
export default ExpenseTable;