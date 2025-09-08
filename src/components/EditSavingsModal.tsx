import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

// Define the Savings type
interface Savings {
  _id: string; 
  description: string;
  category: string;
  amount: number;
  date: string;
}

// Define the form data type
interface SavingsFormData {
  description: string;
  category: string;
  amount: string; // String because input type="number" returns string
  date: string;
}

// Define the props type
interface Props {
  saving: Savings | null; 
  onClose: () => void;
}

const EditSavingsModal = ({ saving, onClose }: Props) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<SavingsFormData>({
    description: "",
    category: "",
    amount: "",
    date: "",
  });

  useEffect(() => {
    if (saving) {
      setFormData({
        description: saving.description,
        category: saving.category,
        amount: String(saving.amount), // Convert number to string for input
        date: saving.date,
      });
    }
  }, [saving]);

  const mutation = useMutation({
    mutationFn: async (data: SavingsFormData) => {
      // Convert amount to number for API
      const payload = { ...data, amount: Number(data.amount) };
      const res = await api.put(`/savings/edit/${saving?._id}`, payload, {
        withCredentials: true,
      });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings"] });
      queryClient.invalidateQueries({ queryKey: ["stats"] });
      onClose();
    },
    onError: (err: any) => {
      console.error("Update failed:", err.response?.data?.message || err.message);
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  if (!saving) return null;

  return (
    <dialog id="edit_savings_modal" className="modal">
      <div className="modal-box rounded-2xl bg-gradient-to-r from-black to-blue-500">
        <h3 className="font-semibold text-xl mb-4 text-white">Edit Savings</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div className="flex flex-col">
            <label className="text-sm font-medium text-white mb-1">Description</label>
            <input
              type="text"
              name="description"
              value={formData.description}
              onChange={handleChange}
              className="input input-bordered w-full bg-black text-white"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-white mb-1">Category</label>
            <input
              type="text"
              name="category"
              value={formData.category}
              onChange={handleChange}
              className="input input-bordered w-full bg-black text-white"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-white mb-1">Amount</label>
            <input
              type="number"
              name="amount"
              value={formData.amount}
              onChange={handleChange}
              className="input input-bordered w-full bg-black text-white"
              required
            />
          </div>
          <div className="flex flex-col">
            <label className="text-sm font-medium text-white mb-1">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="input input-bordered w-full bg-black text-white"
              required
            />
          </div>

          <div className="modal-action flex justify-between">
            <button
              type="button"
              className="btn bg-black text-white hover:bg-gray-800"
              onClick={onClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn bg-blue-600 text-white hover:bg-blue-700"
            >
              {mutation.isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default EditSavingsModal;