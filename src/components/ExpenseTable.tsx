import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import EditExpenseModal from "./EditExpenseModal";

// Define the Expense type
interface Expense {
  _id: string; // Consistent with string IDs
  description: string;
  category: string;
  amount: number;
  date: string;
}

// Define the props type
interface Props {
  data: Expense[];
}

const ExpenseTable = ({ data }: Props) => {
  const [editingExpense, setEditingExpense] = useState<Expense | null>(null);
  const queryClient = useQueryClient();

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/expense/delete/${id}`, { withCredentials: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
    onError: (err: any) => {
      console.error("Delete failed:", err.response?.data?.message || err.message);
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure?")) {
      deleteMutation.mutate(id);
    }
  };

  const openEditModal = (expense: Expense) => {
    setEditingExpense(expense);
    const modal = document.getElementById("edit_expense_modal") as HTMLDialogElement | null;
    modal?.showModal();
  };

  return (
    <>
      <div className="overflow-x-auto mt-8 bg-white rounded-3xl shadow-lg p-4 mb-5">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Expenses</h2>

        <div className="max-h-[400px] overflow-y-auto">
          <table className="table w-full text-gray-900 text-sm sm:text-base">
            <thead className="sticky top-0 bg-white shadow-sm z-10">
              <tr>
                <th className="text-gray-900">Description</th>
                <th className="hidden sm:table-cell text-gray-900">Category</th>
                <th className="text-gray-900">Amount</th>
                <th className="hidden md:table-cell text-gray-900">Date</th>
                <th className="text-gray-900"></th>
              </tr>
            </thead>

            <tbody>
              {data.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-4 text-gray-500">
                    No expenses found.
                  </td>
                </tr>
              ) : (
                data.map((expense) => (
                  <tr
                    key={expense._id}
                    className={`text-xs sm:text-sm md:text-base ${deleteMutation.isPending ? "opacity-50" : ""}`}
                  >
                    <td className="max-w-[120px] truncate">{expense.description}</td>
                    <td className="hidden sm:table-cell">{expense.category}</td>
                    <td className="text-green-600 font-medium">${expense.amount.toFixed(2)}</td>
                    <td className="hidden md:table-cell">
                      {new Date(expense.date).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "short",
                        day: "numeric",
                      })}
                    </td>
                    <td className="flex flex-wrap gap-2">
                      <button
                        className="btn btn-xs sm:btn-sm flex items-center gap-1"
                        onClick={() => openEditModal(expense)}
                        disabled={deleteMutation.isPending}
                      >
                        <Pencil className="w-4 h-4" />
                        <span className="hidden sm:inline">Edit</span>
                      </button>
                      <button
                        className="btn btn-xs sm:btn-sm bg-red-600 border-none text-white flex items-center gap-1"
                        onClick={() => handleDelete(expense._id)}
                        disabled={deleteMutation.isPending}
                      >
                        <Trash2 className="w-4 h-4" />
                        <span className="hidden sm:inline">Delete</span>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {editingExpense && (
        <EditExpenseModal
          expense={editingExpense}
          onClose={() => setEditingExpense(null)}
        />
      )}
    </>
  );
};

export default ExpenseTable;