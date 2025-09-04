import {ArrowUp,ArrowDown } from 'lucide-react'


export default function Table() {
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
      <div className="px-6 py-4 border-b border-gray-200">
        <h2 className="text-lg font-semibold text-gray-800">Recent Transactions</h2>
      </div>

      <table className="w-full text-sm text-left text-gray-600">
        <tbody>
          {/* Row 1 */}
          <tr className="hover:bg-gray-50 transition">
            <td className="px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-green-600" />
              </div>
            </td>
            <td className="px-6 py-4">
              <p className="font-medium text-gray-800">Cy Ganderton</p>
              <p className="text-xs text-gray-500">Quality Control Specialist</p>
            </td>
            <td className="px-6 py-4 text-right font-semibold text-green-600">
              +$250
            </td>
          </tr>

          {/* Row 2 */}
          <tr className="hover:bg-gray-50 transition border-t border-gray-100">
            <td className="px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                <ArrowDown className="w-4 h-4 text-red-600" />
              </div>
            </td>
            <td className="px-6 py-4">
              <p className="font-medium text-gray-800">Hart Hagerty</p>
              <p className="text-xs text-gray-500">Desktop Support Technician</p>
            </td>
            <td className="px-6 py-4 text-right font-semibold text-red-600">
              -$120
            </td>
          </tr>

          {/* Row 3 */}
          <tr className="hover:bg-gray-50 transition border-t border-gray-100">
            <td className="px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-green-600" />
              </div>
            </td>
            <td className="px-6 py-4">
              <p className="font-medium text-gray-800">Brice Swyre</p>
              <p className="text-xs text-gray-500">Tax Accountant</p>
            </td>
            <td className="px-6 py-4 text-right font-semibold text-green-600">
              +$300
            </td>
          </tr>

          <tr className="hover:bg-gray-50 transition border-t border-gray-100">
            <td className="px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-green-600" />
              </div>
            </td>
            <td className="px-6 py-4">
              <p className="font-medium text-gray-800">Brice Swyre</p>
              <p className="text-xs text-gray-500">Tax Accountant</p>
            </td>
            <td className="px-6 py-4 text-right font-semibold text-green-600">
              +$300
            </td>
          </tr>
          <tr className="hover:bg-gray-50 transition border-t border-gray-100">
            <td className="px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-green-600" />
              </div>
            </td>
            <td className="px-6 py-4">
              <p className="font-medium text-gray-800">Brice Swyre</p>
              <p className="text-xs text-gray-500">Tax Accountant</p>
            </td>
            <td className="px-6 py-4 text-right font-semibold text-green-600">
              +$300
            </td>
          </tr>
          <tr className="hover:bg-gray-50 transition border-t border-gray-100">
            <td className="px-6 py-4">
              <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center">
                <ArrowUp className="w-4 h-4 text-green-600" />
              </div>
            </td>
            <td className="px-6 py-4">
              <p className="font-medium text-gray-800">Brice Swyre</p>
              <p className="text-xs text-gray-500">Tax Accountant</p>
            </td>
            <td className="px-6 py-4 text-right font-semibold text-green-600">
              +$300
            </td>
          </tr>
          
        </tbody>

      </table>
    </div>
  );
};


