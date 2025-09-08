import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

// Define the shape of the form data
interface SavingsFormData {
  description: string;
  category: string;
  amount: string; // Keeping as string since input type="number" returns string
  date: string;
}

// Define the initial form data
const initialFormData: SavingsFormData = {
  description: "",
  category: "",
  amount: "",
  date: "",
};

const AddSavingsModal = () => {
  const [formData, setFormData] = useState<SavingsFormData>(initialFormData);
  const queryClient = useQueryClient();

  // Mutation to post savings
  const mutation = useMutation({
    mutationFn: async (data: SavingsFormData) => {
      const res = await api.post("/savings", data, { withCredentials: true });
      return res.data;
    },
    onSuccess: () => {
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ["savings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });

      // Reset form and close modal
      setFormData(initialFormData);
      const modal = document.getElementById(
        "add_savings_modal"
      ) as HTMLDialogElement | null;
      modal?.close();
    },
    onError: (err: any) => {
      console.error(err.response?.data?.message || err.message);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <dialog id="add_savings_modal" className="modal">
      <div className="modal-box rounded-2xl bg-gradient-to-br from-white via-gray-50 to-blue-100 shadow-2xl border border-gray-200">
        <h3 className="font-semibold text-2xl mb-6 text-gray-800 text-center">
          Add New Savings
        </h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-5">
          {/* Description */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <input
              type="text"
              name="description"
              placeholder="Freelance project"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 text-gray-800"
              value={formData.description}
              onChange={handleChange}
              required
            />
          </div>

          {/* Category */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Category
            </label>
            <input
              type="text"
              name="category"
              placeholder="Work, Gift"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 text-gray-800"
              value={formData.category}
              onChange={handleChange}
              required
            />
          </div>

          {/* Amount */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Amount
            </label>
            <input
              type="number"
              name="amount"
              placeholder="250"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 text-gray-800"
              value={formData.amount}
              onChange={handleChange}
              required
            />
          </div>

          {/* Date */}
          <div className="flex flex-col">
            <label className="text-sm font-medium text-gray-700 mb-1">
              Date
            </label>
            <input
              type="date"
              name="date"
              className="input input-bordered w-full rounded-xl bg-white border-gray-300 focus:border-blue-500 focus:ring focus:ring-blue-200 text-gray-800"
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
                const modal = document.getElementById(
                  "add_savings_modal"
                ) as HTMLDialogElement | null;
                modal?.close();
              }}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn rounded-xl px-6 bg-blue-600 border-none text-white hover:bg-blue-700 shadow-md"
            >
              {mutation.isPending ? "Adding..." : "Add Savings"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default AddSavingsModal;
