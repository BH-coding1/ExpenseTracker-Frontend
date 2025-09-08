import { MinusCircle, PlusCircle, PiggyBank } from "lucide-react";
import AddIncomeModal from "@/components/AddIncomeModal.tsx";
import AddSavingsModal from "@/components/AddSavingsModal.tsx";
import AddExpenseModal from "@/components/AddExpenseModal.tsx";
const ManageFinanceCard = ({ type }: { type: "Inc" | "Exp" | "Sav" }) => {
  let title, gradientColor, buttonLabel, icon, buttonAction;

  if (type === "Inc") {
    title = "Manage Income";
    buttonAction = () => {
      (document.getElementById("add_income_modal") as HTMLDialogElement).showModal();
    };
    gradientColor = "to-green-500";
    buttonLabel = "Add Income";
    icon = <PlusCircle className="w-5 h-5" />;

  } else if (type === "Exp") {
    title = "Manage Expense";
    gradientColor = "to-red-500";
    buttonLabel = "Add Expense";
    icon = <MinusCircle className="w-5 h-5" />;
    buttonAction = () => {
      (document.getElementById("add_expense_modal") as HTMLDialogElement).showModal();
    };
  } else {
    title = "Manage Savings";
    gradientColor = "to-blue-500";
    buttonLabel = "Add Savings";
    icon = <PiggyBank className="w-5 h-5" />;
    buttonAction = () => {
      (document.getElementById("add_savings_modal") as HTMLDialogElement).showModal();
    };
  }

  return (
    <>
    <div
      className={`rounded-2xl bg-gradient-to-r from-black ${gradientColor} text-white shadow-sm p-6 flex items-center justify-between`}
    >
      <div>
        <h2 className="text-2xl font-semibold">{title}</h2>
        <p className="text-gray-300 text-sm mt-1">
          Track and organize your finances
        </p>
      </div>
      <button onClick={()=>buttonAction() } className="flex items-center gap-2 bg-white text-black px-4 py-2 rounded-xl font-medium hover:bg-gray-200 transition">
        {icon}
        {buttonLabel}
      </button>
    </div>
     {type === "Inc" && <AddIncomeModal /> || type === 'Exp' && <AddExpenseModal/> || type === 'Sav' && <AddSavingsModal/> }
      </>
  );
};

export default ManageFinanceCard;
