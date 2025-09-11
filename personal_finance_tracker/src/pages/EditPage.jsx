import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { motion } from "framer-motion";

// Use environment variable for API URL, fallback to localhost for development
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function EditPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState(0);
  const [type, setType] = useState("Income");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch(`${API_URL}/transactions/${id}`)
      .then((res) => res.json())
      .then((data) => {
        if (data && data._id) {
          setDescription(data.description);
          setAmount(data.amount);
          setType(data.type);
        } else {
          setError("Transaction not found.");
        }
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to fetch transaction.");
        setLoading(false);
      });
  }, [id]);

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`${API_URL}/transactions/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ description, amount, type }),
      });
      if (!res.ok) throw new Error("Failed to update transaction");
      navigate("/dashboard");
    } catch (err) {
      setError("Could not update transaction. Please try again.");
    } finally {
      setLoading(false);
    }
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

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-900 to-blue-700 text-white">
        <div className="bg-blue-900 p-10 rounded-2xl shadow-xl w-full max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Error</h2>
          <p className="mb-6 text-blue-200">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-black via-blue-900 to-blue-700 text-white">
      <motion.form
        className="bg-blue-900 p-10 rounded-2xl shadow-xl w-full max-w-md text-center"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-4">Edit Transaction</h2>
        <div className="mb-6">
          <input
            type="text"
            className="w-full px-4 py-2 rounded mb-3 bg-black/40 text-white border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            required
          />
          <input
            type="number"
            className="w-full px-4 py-2 rounded mb-3 bg-black/40 text-white border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Amount"
            value={amount}
            onChange={(e) => setAmount(Number(e.target.value))}
            required
          />
          <select
            className="w-full px-4 py-2 rounded bg-black/40 text-white border border-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={type}
            onChange={(e) => setType(e.target.value)}
          >
            <option value="Income">Income</option>
            <option value="Expense">Expense</option>
          </select>
        </div>
        {error && <div className="mb-4 text-red-400">{error}</div>}
        <motion.button
          type="submit"
          className="bg-blue-500 text-white px-6 py-2 rounded-full shadow-lg hover:bg-blue-700 font-semibold"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          disabled={loading}
        >
          {loading ? "Saving..." : "Save Changes"}
        </motion.button>
      </motion.form>
    </div>
  );
}
