import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend
} from 'chart.js';
import { Doughnut } from 'react-chartjs-2';

ChartJS.register(ArcElement, Tooltip, Legend);

// Use environment variable for API URL, fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Dashboard() {
  const [transactions, setTransactions] = useState([]);
  const [filter, setFilter] = useState('All');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/transactions`)
      .then(res => res.json())
      .then(data => {
        setTransactions(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filteredTransactions = filter === 'All'
    ? transactions
    : transactions.filter(tx => tx.type === filter);

  const income = transactions.filter(tx => tx.type === 'Income').reduce((sum, tx) => sum + tx.amount, 0);
  const expense = transactions.filter(tx => tx.type === 'Expense').reduce((sum, tx) => sum + Math.abs(tx.amount), 0);
  const chartData = {
    labels: ['Income', 'Expense'],
    datasets: [
      {
        data: [income, expense],
        backgroundColor: ['#3b82f6', '#ef4444'],
        borderColor: ['#1e3a8a', '#991b1b'],
        borderWidth: 2,
      },
    ],
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-900 to-black text-white">
        <div className="bg-blue-900 p-10 rounded-2xl shadow-xl w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Loading...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-blue-900 to-black text-white flex flex-col items-center py-10 px-4">
      <motion.div
        className="max-w-4xl w-full bg-gradient-to-br from-blue-900 via-blue-900 to-blue-700 rounded-3xl shadow-2xl p-10"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <div className="flex flex-col md:flex-row justify-between items-center mb-10 gap-10">
          <div className="flex-1">
            <h2 className="text-4xl font-extrabold text-blue-200 mb-4 tracking-tight">Dashboard</h2>
            <div className="flex gap-3 mt-2 mb-6">
              {['All', 'Income', 'Expense'].map(f => (
                <button
                  key={f}
                  className={`px-5 py-2 rounded-full text-sm font-semibold transition shadow ${filter === f ? 'bg-blue-500 text-white scale-105' : 'bg-black/40 text-blue-300 hover:bg-blue-700 hover:text-white'}`}
                  onClick={() => setFilter(f)}
                >{f}</button>
              ))}
            </div>
            <div className="grid grid-cols-2 gap-6 mb-8">
              <div className="bg-black/60 rounded-xl p-6 flex flex-col items-center shadow">
                <span className="text-blue-400 text-lg font-semibold mb-2">Total Income</span>
                <span className="text-2xl font-bold text-green-400">${income}</span>
              </div>
              <div className="bg-black/60 rounded-xl p-6 flex flex-col items-center shadow">
                <span className="text-blue-400 text-lg font-semibold mb-2">Total Expense</span>
                <span className="text-2xl font-bold text-red-400">${expense}</span>
              </div>
            </div>
          </div>
          <div className="flex-1 flex flex-col items-center justify-center">
            <div className="w-44 h-44 mb-4">
              <Doughnut data={chartData} options={{ plugins: { legend: { labels: { color: '#fff', font: { size: 14 } } } } }} />
            </div>
            <Link to="/add">
              <motion.button
                className="bg-blue-500 text-white px-6 py-3 rounded-full shadow-lg hover:bg-blue-700 font-semibold text-lg"
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.95 }}
              >
                + Add Transaction
              </motion.button>
            </Link>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-separate border-spacing-y-2">
            <thead>
              <tr className="text-blue-400 text-lg">
                <th>Description</th>
                <th>Amount</th>
                <th>Type</th>
                <th>Category</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((tx) => (
                <motion.tr
                  key={tx._id}
                  className="bg-black/60 rounded-xl hover:bg-blue-950 transition"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.5, delay: 0.1 }}
                >
                  <td className="py-4 px-6 rounded-l-xl font-medium">{tx.description}</td>
                  <td className={`py-4 px-6 font-bold ${tx.amount > 0 ? 'text-green-400' : 'text-red-400'}`}>{tx.amount > 0 ? `+$${tx.amount}` : `-$${Math.abs(tx.amount)}`}</td>
                  <td className="py-4 px-6">{tx.type}</td>
                  <td className="py-4 px-6">{tx.category || "-"}</td>
                  <td className="py-4 px-6 rounded-r-xl flex gap-2">
                    <Link to={`/${tx._id}/edit`}>
                      <motion.button
                        className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 text-xs font-semibold shadow"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Edit
                      </motion.button>
                    </Link>
                    <Link to={`/${tx._id}/delete`}>
                      <motion.button
                        className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 text-xs font-semibold shadow"
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        Delete
                      </motion.button>
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </motion.div>
    </div>
  );
}
