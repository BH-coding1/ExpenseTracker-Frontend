import { Pencil, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useState } from "react";
import api from "@/lib/axios";
import EditIncomeModal from "./EditIncomeModal";

type Income = {
  _id: number;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = { data: Income[] };

const IncomeTable = ({ data }: Props) => {
  const queryClient = useQueryClient();
  const [editingIncome, setEditingIncome] = useState<Income | null>(null);

  const deleteMutation = useMutation({
    mutationFn: async (id: number) => {
      await api.delete(`/income/delete/${id}`, { withCredentials: true });
    },
    onSuccess: () =>
       {queryClient.invalidateQueries({ queryKey: ["income"] })
     queryClient.invalidateQueries({ queryKey: ["stats"] });
  },
  });

  const handleDelete = (id: number) => {
    if (confirm("Are you sure?")) deleteMutation.mutate(id);
  };

  return (
    <>
      <div className="overflow-x-auto mt-8 bg-white rounded-3xl shadow-lg p-4 mb-5">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Incomes</h2>
        <div className="max-h-[400px] overflow-y-auto">
          <table className="table w-full text-gray-900 text-sm sm:text-base">
            <thead className="sticky top-0 bg-white z-10">
              <tr>
               
                <th className="text-gray-900">Description</th>
                <th className="hidden sm:table-cell text-gray-900">Category</th>
                <th className="text-gray-900">Amount</th>
                <th className="hidden md:table-cell text-gray-900">Date</th>
                <th className="text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((income) => (
                <tr key={income._id}>
                  
                  <td className="max-w-[120px] truncate">{income.description}</td>
                  <td className="hidden sm:table-cell">{income.category}</td>
                  <td className="text-green-600 font-medium">${income.amount}</td>
                  <td className="hidden md:table-cell">{new Date(income.date).toDateString()}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-sm flex items-center gap-1"
                      onClick={() => setEditingIncome(income)}
                    >
                      <Pencil className="w-4 h-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      className="btn btn-sm bg-red-600 border-none text-white flex items-center gap-1"
                      onClick={() => handleDelete(income._id)}
                    >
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

      {editingIncome && (
        <EditIncomeModal
          income={editingIncome}
          onClose={() => setEditingIncome(null)}
        />
      )}
    </>
  );
};

export default IncomeTable;