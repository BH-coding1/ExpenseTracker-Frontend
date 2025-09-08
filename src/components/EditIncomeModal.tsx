import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";


interface Income {
  _id: string | number; 
  description: string;
  category: string;
  amount: number;
  date: string;
}

// Define the form data type
interface IncomeFormData {
  description: string;
  category: string;
  amount: string; // String because input type="number" returns string
  date: string;
}

// Define the props type
interface Props {
  income: Income | null;
  onClose: () => void;
}

const EditIncomeModal = ({ income, onClose }: Props) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState<IncomeFormData>({
    description: "",
    category: "",
    amount: "",
    date: "",
  });

  useEffect(() => {
    if (income) {
      setFormData({
        description: income.description,
        category: income.category,
        amount: String(income.amount), // Convert number to string for input
        date: income.date,
      });
    }
  }, [income]);

  const updateMutation = useMutation({
    mutationFn: async (data: IncomeFormData) => {
      
      const payload = { ...data, amount: Number(data.amount) };
      await api.put(`/income/edit/${income?._id}`, payload, {
        withCredentials: true,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["income"] });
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
    updateMutation.mutate(formData);
  };

  if (!income) return null;

  return (
    <dialog id="edit_income_modal" className="modal">
      <div className="modal-box rounded-2xl bg-gradient-to-r from-black to-green-500">
        <h3 className="font-semibold text-xl mb-4 text-white">Edit Income</h3>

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
              className="btn bg-white text-black hover:bg-gray-200"
            >
              {updateMutation.isPending ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default EditIncomeModal;