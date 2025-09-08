import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";
import EditSavingsModal from "./EditSavingsModal";

type Savings = {
  _id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = {
  data: Savings[];
};

const SavingsTable = ({ data }: Props) => {
  const [editingSaving, setEditingSaving] = useState<Savings | null>(null);
  const queryClient = useQueryClient();

  // Delete mutation
  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/savings/delete/${id}`, { withCredentials: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
    },
  });

  const handleDelete = (id: string) => {
    if (confirm("Are you sure you want to delete this saving?")) {
      deleteMutation.mutate(id);
    }
  };

  return (
    <>
      <div className="overflow-x-auto mt-8 bg-white rounded-3xl shadow-lg p-4 mb-5">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Recent Savings</h2>
        <div className="max-h-[400px] overflow-y-auto">
          <table className="table w-full text-gray-900 text-sm sm:text-base">
            <thead className="sticky top-0 bg-white shadow-sm z-10">
              <tr>
                <th className="text-gray-900">Description</th>
                <th className="hidden sm:table-cell text-gray-900">Category</th>
                <th className="text-gray-900">Amount</th>
                <th className="hidden md:table-cell text-gray-900" >Date</th>
                <th className="text-gray-900">Actions</th>
              </tr>
            </thead>
            <tbody>
              {data.map((saving) => (
                <tr key={saving._id} className="text-xs sm:text-sm md:text-base">
                  <td className="max-w-[120px] truncate">{saving.description}</td>
                  <td className="hidden sm:table-cell">{saving.category}</td>
                  <td className="text-green-600 font-medium">${saving.amount}</td>
                  <td className="hidden md:table-cell">{new Date(saving.date).toDateString()}</td>
                  <td className="flex gap-2">
                    <button
                      className="btn btn-xs sm:btn-sm flex items-center gap-1"
                      onClick={() => setEditingSaving(saving)}
                    >
                      <Pencil className="w-4 h-4" />
                      <span className="hidden sm:inline">Edit</span>
                    </button>
                    <button
                      className="btn btn-xs sm:btn-sm bg-red-600 text-white flex items-center gap-1"
                      onClick={() => handleDelete(saving._id)}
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

      {editingSaving && (
        <EditSavingsModal saving={editingSaving} onClose={() => setEditingSaving(null)} />
      )}
    </>
  );
};

export default SavingsTable;