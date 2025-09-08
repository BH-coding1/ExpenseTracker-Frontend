import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

interface StatCardProps {
  income: number;
  expense: number;
  savings: number;
}

export default function StatCard({ income, expense, savings }: StatCardProps) {
  const data = {
    labels: ['Income', 'Expense', 'Savings'],
    datasets: [
      {
        label: 'Expenses',
        data: [income, expense, savings],
        backgroundColor: ['rgba(13, 199, 81, 1)', '#ff2525ff', '#1515faff'],
        borderColor: ['#fff', '#fff', '#fff'],
        borderWidth: 2,
      },
    ],
  };

  return (
    <div className="bg-white shadow-lg rounded-2xl p-4 w-98 h-auto">
      <h2 className="text-lg font-semibold mb-2 text-center text-gray-500">Financial statistics</h2>
      <Doughnut data={data} className="justify-center" />
    </div>
  );
}




