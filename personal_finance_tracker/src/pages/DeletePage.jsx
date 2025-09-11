import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

// Use environment variable for API URL, fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function DeletePage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [tx, setTx] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`${API_URL}/transactions/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setTx(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  function handleDelete() {
    fetch(`${API_URL}/transactions/${id}`, {
      method: "DELETE",
    })
      .then((res) => res.json())
      .then(() => {
        navigate("/dashboard");
      });
  }

  function handleCancel() {
    navigate("/dashboard");
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-900 to-blue-700 text-white">
        <div className="bg-blue-900 p-10 rounded-2xl shadow-xl w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Loading...</h2>
        </div>
      </div>
    );
  }

  if (!tx || !tx._id) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-900 to-blue-700 text-white">
        <div className="bg-blue-900 p-10 rounded-2xl shadow-xl w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Transaction Not Found</h2>
          <p className="mb-6 text-blue-200">No transaction found for ID: {id}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-900 to-blue-700 text-white">
      <motion.div
        className="bg-blue-900 p-10 rounded-2xl shadow-xl w-full max-w-md text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
        <h2 className="text-2xl font-bold mb-4">Delete Transaction</h2>
        <p className="mb-6 text-blue-200">Are you sure you want to delete the following transaction?</p>
        <div className="mb-6 bg-black/40 rounded-lg p-4">
          <div className="text-lg font-semibold mb-2">{tx.description}</div>
          <div className="mb-1">
            Amount: <span className="text-blue-300">{tx.amount > 0 ? `+$${tx.amount}` : `-$${Math.abs(tx.amount)}`}</span>
          </div>
          <div>Type: <span className="text-blue-300">{tx.type}</span></div>
        </div>
        <div className="flex justify-center gap-4">
          <motion.button
            className="bg-red-600 text-white px-6 py-2 rounded-full shadow-lg hover:bg-red-700 font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleDelete}
          >
            Yes, Delete
          </motion.button>
          <motion.button
            className="bg-blue-500 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-700 font-semibold"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleCancel}
          >
            Cancel
          </motion.button>
        </div>
      </motion.div>
    </div>
  );
}
