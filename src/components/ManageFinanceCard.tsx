import { MinusCircle, PlusCircle, PiggyBank } from "lucide-react";
import AddIncomeModal from "@/components/AddIncomeModal.tsx";
const ManageFinanceCard = ({ type }: { type: "Inc" | "Exp" | "Sav" }) => {
  let title, gradientColor, buttonLabel, icon, buttonAction;

  if (type === "Inc") {
    title = "Manage Income";
    buttonAction = () => {
      (document.getElementById("add_income_modal") as HTMLDialogElement).showModal();
    };
    gradientColor = "green";
    buttonLabel = "Add Income";
    icon = <PlusCircle className="w-5 h-5" />;
  } else if (type === "Exp") {
    title = "Manage Expense";
    gradientColor = "red";
    buttonLabel = "Add Expense";
    icon = <MinusCircle className="w-5 h-5" />;
  } else {
    title = "Manage Savings";
    gradientColor = "blue";
    buttonLabel = "Add Savings";
    icon = <PiggyBank className="w-5 h-5" />;
  }

  return (
    <>
    <div
      className={`rounded-2xl bg-gradient-to-r from-black to-${gradientColor}-500 text-white shadow-sm p-6 flex items-center justify-between`}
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
     {type === "Inc" && <AddIncomeModal />}
      </>
  );
};

export default ManageFinanceCard;
