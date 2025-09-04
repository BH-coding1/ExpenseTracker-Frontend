import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import { Doughnut } from 'react-chartjs-2';
ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ['Income', 'Expense', 'Savings'],
  datasets: [
    {
      label: 'Expenses',
      data: [200, 800, 150,],
      backgroundColor: ['#00fafaff', '#390080ff', '#facc15'],
      borderColor: ['#fff', '#fff', '#fff',],
      borderWidth: 2,
    },
  ],
};


export default function StatCard() {
  return (
   <div className="bg-white shadow-lg rounded-2xl p-4 w-110 h-auto">
      <h2 className="text-lg font-semibold mb-2 text-center text-gray-500">Financial statistics</h2>
      <Doughnut data={data} className='justify-center'/>
    </div>
  );
}




