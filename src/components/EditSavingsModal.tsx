import { useState, useEffect } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import api from "@/lib/axios";

type Savings = {
  _id: string;
  description: string;
  category: string;
  amount: number;
  date: string;
};

type Props = {
  saving: Savings;
  onClose: () => void;
};

const EditSavingsModal = ({ saving, onClose }: Props) => {
  const [formData, setFormData] = useState(saving);
  const queryClient = useQueryClient();

  useEffect(() => {
    setFormData(saving);
  }, [saving]);

  const mutation = useMutation({
    mutationFn: async (data: Savings) => {
      const res = await api.put(`/savings/edit/${saving._id}`, data, { withCredentials: true });
      return res.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["savings"] });
       queryClient.invalidateQueries({ queryKey: ["stats"] });
      onClose();
    },
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutation.mutate(formData);
  };

  return (
    <dialog open className="modal">
      <div className="modal-box rounded-2xl bg-gradient-to-r from-black to-blue-500">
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
            <button type="submit" className="btn bg-blue-600 text-white">
              {mutation.isLoading ? "Saving..." : "Save"}
            </button>
          </div>
        </form>
      </div>
    </dialog>
  );
};

export default EditSavingsModal;