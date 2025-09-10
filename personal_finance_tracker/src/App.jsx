import { motion } from "framer-motion";
import { Link, useNavigate } from "react-router-dom";
import { Chart, registerables } from "chart.js";
import { Bar, Doughnut } from "react-chartjs-2";

Chart.register(...registerables);

export default function HeroSection() {
  const navigate = useNavigate();
  function handleGetStarted() {
    navigate("/dashboard");
  }
  const chartData = {
    labels: ['January', 'February', 'March', 'April', 'May', 'June', 'July'],
    datasets: [
      {
        label: 'Income',
        data: [4000, 4500, 3000, 5000, 4600, 7000, 8000],
        backgroundColor: 'rgba(56, 189, 248, 0.8)',
        borderColor: 'rgba(56, 189, 248, 1)',
        borderWidth: 1,
      },
      {
        label: 'Expenses',
        data: [3000, 3500, 2000, 4000, 3800, 6000, 7000],
        backgroundColor: 'rgba(248, 113, 113, 0.8)',
        borderColor: 'rgba(248, 113, 113, 1)',
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-black via-blue-900 to-black text-white overflow-hidden">
      {/* Navbar */}
      <nav className="flex justify-between items-center px-8 py-4">
        <div className="text-2xl font-bold text-blue-400">PF Tracker</div>
        <ul className="flex space-x-6 text-sm">
          <li>
            <Link to="/dashboard" className="hover:text-blue-600 cursor-pointer">
              Dashboard
            </Link>
          </li>
          <li className="hover:text-blue-600 cursor-pointer">Transactions</li>
          <li className="hover:text-blue-600 cursor-pointer">Budgets</li>
          <li className="hover:text-blue-600 cursor-pointer">Reports</li>
          <li className="hover:text-blue-600 cursor-pointer">Settings</li>
        </ul>
        <button className="bg-blue-600 hover:bg-blue-500 px-4 py-2 rounded-full text-sm flex items-center space-x-2 text-white shadow-lg">
          <span>Sign Up</span>
        </button>
      </nav>

      {/* Main Content with animation */}
      <motion.div
        className="flex flex-col items-center justify-center text-center h-[80vh] px-4"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
      >
        <motion.div
          className="bg-blue-900 px-4 py-2 rounded-full text-xs mb-6 inline-flex items-center space-x-2 shadow"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
        >
          <div className="w-2 h-2 bg-blue-400 rounded-full"></div>
          <span>Secure & Smart</span>
        </motion.div>

        <motion.h1
          className="text-4xl md:text-5xl font-extrabold mb-4 leading-snug text-blue-200"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          Personal Finance Tracker<br />
          <span className="text-blue-400">Track. Save. Grow.</span>
        </motion.h1>

        <motion.p
          className="max-w-xl text-blue-100 mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
        >
          Effortlessly manage your income, expenses, and savings goals with a beautiful, intuitive dashboard.
        </motion.p>

        <motion.button
          className="bg-blue-500 text-white px-6 py-3 rounded-full hover:bg-blue-700 transition shadow-lg"
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.5 }}
          onClick={handleGetStarted}
        >
          Get Started
        </motion.button>
      </motion.div>
      <footer className="absolute bottom-4 w-full text-center text-blue-300 text-xs">&copy; 2025 Personal Finance Tracker. All rights reserved.</footer>

      {/* Chart.js Example */}
      {/* <div className="max-w-4xl mx-auto py-16">
        <h2 className="text-2xl font-bold text-center text-blue-200 mb-8">Your Financial Overview</h2>
        <div className="bg-blue-800 p-6 rounded-lg shadow-lg">
          <Bar
            data={chartData}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  labels: {
                    color: 'white',
                  },
                },
              },
              scales: {
                x: {
                  ticks: {
                    color: 'white',
                  },
                  grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                  },
                },
                y: {
                  ticks: {
                    color: 'white',
                  },
                  grid: {
                    color: 'rgba(255, 255, 255, 0.1)',
                  },
                },
              },
            }}
          />
          {chartData && chartData.datasets[0].data.length > 0 && (
            <Doughnut
              data={chartData}
              options={{
                responsive: true,
                plugins: {
                  legend: {
                    labels: {
                      color: 'white',
                    },
                  },
                },
                scales: {
                  x: {
                    ticks: {
                      color: 'white',
                    },
                    grid: {
                      color: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                  y: {
                    ticks: {
                      color: 'white',
                    },
                    grid: {
                      color: 'rgba(255, 255, 255, 0.1)',
                    },
                  },
                },
              }}
            />
          )}
        </div>
      </div>  */}
    </div>
  );
}
