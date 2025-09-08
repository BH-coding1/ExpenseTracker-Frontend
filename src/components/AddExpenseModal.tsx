import { useState } from "react";
import { useMutation, useQueryClient, type UseMutationResult } from "@tanstack/react-query";
import api from "@/lib/axios";

// Define the type for form data
type ExpenseFormData = {
  description: string;
  category: string;
  amount: number | string;
  date: string;
};

const initialFormData: ExpenseFormData = {
  description: "",
  category: "",
  amount: "",
  date: "",
};

const AddExpenseModal = () => {
  const [formData, setFormData] = useState<ExpenseFormData>(initialFormData);
  const queryClient = useQueryClient();

  // Properly typed mutation
  const mutation: UseMutationResult<any, any, ExpenseFormData, unknown> = useMutation({
    mutationFn: async (data: ExpenseFormData) => {
      const res = await api.post("/expense", data, { withCredentials: true });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["expenses"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      setFormData(initialFormData); // reset form
      const modal = document.getElementById("add_expense_modal") as HTMLDialogElement;
      modal?.close();
    },
    onError: (err: any) => {
      console.error(err.response?.data?.message || err.message);
      alert(err.response?.data?.message || "Failed to add expense");
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    // Convert amount to number if the field is amount
    setFormData({
      ...formData,
      [name]: name === "amount" ? Number(value) : value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <dialog id="add_expense_modal" className="modal">
      <div className="modal-box rounded-2xl bg-gradient-to-br from-white via-gray-50 to-red-100 shadow-2xl border border-gray-200">
        <h3 className="font-semibold text-2xl mb-6 text-gray-800 text-center">Add New Expense</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Description */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Description</label>
            <input
              type="text"
              name="description"
              placeholder="Freelance project"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 text-gray-800"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Category</label>
            <input
              type="text"
              name="category"
              placeholder="Work, Gift"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 text-gray-800"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          {/* Amount */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Amount</label>
            <input
              type="number"
              name="amount"
              placeholder="250"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 text-gray-800"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">Date</label>
            <input
              type="date"
              name="date"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-green-500 focus:ring focus:ring-green-200 text-gray-800"
              value={formData.date}
              onChange={handleChange}
              required
            />
          </div>

          {/* Actions */}
          <div className="modal-action flex justify-between">
            <button
              type="button"
              className="btn rounded-xl px-5 bg-gray-200 text-gray-800 hover:bg-gray-300"
              onClick={() => {
                setFormData(initialFormData);
                const modal = document.getElementById("add_expense_modal") as HTMLDialogElement;
                modal?.close();
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              
              className="btn rounded-xl px-6 bg-red-600 border-none text-white hover:bg-red-700 shadow-md"
            >
              
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default AddExpenseModal;