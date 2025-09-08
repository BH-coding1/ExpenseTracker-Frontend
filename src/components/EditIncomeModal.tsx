import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

type Income = {
  id: number;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = {
  income: Income | null;
  onClose: () => void;
};

const EditIncomeModal = ({ income, onClose }: Props) => {
  const queryClient = useQueryClient();
  const [formData, setFormData] = useState({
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
        amount: String(income.amount),
        date: income.date,
      });
    }
  }, [income]);

  const updateMutation = useMutation({
    mutationFn: async (data: typeof formData) => {
      await api.put(`/income/edit/${income?._id}`, data, { withCredentials: true });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["income"] });
       queryClient.invalidateQueries({ queryKey: ["stats"] });
      onClose();
    },
    onError: (err: any) => console.error("Update failed:", err.message),
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    updateMutation.mutate(formData);
  };

  if (!income) return null;

  return (
    <dialog id="edit_income_modal" open className="modal">
      <div className="modal-box rounded-2xl bg-gradient-to-r from-black to-green-500">
        <h3 className="font-semibold text-xl mb-4">Edit Savings</h3>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="input input-bordered w-full bg-black"
            required
          />
          <input
            type="text"
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="input input-bordered w-full bg-black"
            required
          />
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            className="input input-bordered w-full bg-black"
            required
          />
          <input
            type="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            className="input input-bordered w-full  bg-black"
            required
          />

          <div className="modal-action flex justify-between">
            <button
              type="button"
              className="btn bg-black text-white "
              onClick={onClose}
            >
              Cancel
            </button>
            <button type="submit" className="btn bg-white text-black">
              {updateMutation.isLoading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default EditIncomeModal;