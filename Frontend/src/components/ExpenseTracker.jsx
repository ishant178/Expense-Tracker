import { useState } from "react";
import {
  Plus,
  Trash2,
  ArrowUpRight,
  ArrowDownRight,
  UserPlus,
} from "lucide-react";

const ExpenseTracker = () => {
  // Friends State
  const [friends, setFriends] = useState([]);

  const [newFriend, setNewFriend] = useState("");

  // Expense States
  const [paidBy, setPaidBy] = useState("");
  const [description, setDescription] = useState("");
  const [amount, setAmount] = useState("");

  const [expenses, setExpenses] = useState([]);

  // Add Friend
  const handleAddFriend = () => {
    const trimmedFriend = newFriend.trim();

    // Empty Validation
    if (!trimmedFriend) return;

    // Duplicate Validation
    if (friends.includes(trimmedFriend)) {
      alert("Friend already exists");
      return;
    }

    setFriends([...friends, trimmedFriend]);

    setNewFriend("");
  };

  // Delete Friend
  const handleDeleteFriend = (friendName) => {
    const updatedFriends = friends.filter((friend) => friend !== friendName);

    setFriends(updatedFriends);

    // Remove friend expenses also
    const updatedExpenses = expenses.filter(
      (expense) => expense.paidBy !== friendName,
    );

    setExpenses(updatedExpenses);
  };

  // Add Expense
  const handleAddExpense = () => {
    if (!paidBy || !description.trim() || !amount) {
      alert("Please fill all fields");
      return;
    }

    const newExpense = {
      id: Date.now(),
      paidBy,
      description,
      amount: Number(amount),
    };

    setExpenses([...expenses, newExpense]);

    setPaidBy("");
    setDescription("");
    setAmount("");
  };

  // Delete Expense
  const handleDeleteExpense = (id) => {
    const updatedExpenses = expenses.filter((item) => item.id !== id);

    setExpenses(updatedExpenses);
  };

  // Total Expense
  const totalExpense = expenses.reduce((total, item) => total + item.amount, 0);

  // Per Person Share
  const perPerson = friends.length > 0 ? totalExpense / friends.length : 0;

  // Calculate Balances
  const balances = {};

  friends.forEach((friend) => {
    balances[friend] = 0;
  });

  expenses.forEach((expense) => {
    balances[expense.paidBy] += expense.amount;
  });

  return (
    <div className="min-h-screen bg-[#020617] text-white p-4 sm:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl sm:text-5xl font-bold">Expense Tracker 💸</h1>

          <p className="text-gray-400 mt-2">Track group expenses easily</p>
        </div>

        {/* Add Friend Section */}
        <div className="bg-[#0f172a] p-6 rounded-3xl border border-white/10 mb-8">
          <h2 className="text-2xl font-bold mb-5">Add Friends</h2>

          <div className="flex flex-col sm:flex-row gap-4">
            <input
              type="text"
              placeholder="Enter Friend Name"
              value={newFriend}
              onChange={(e) => setNewFriend(e.target.value)}
              className="flex-1 bg-[#1e293b] border border-white/10 rounded-xl px-4 py-3 outline-none focus:border-cyan-400"
            />

            <button
              onClick={handleAddFriend}
              className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all"
            >
              <UserPlus size={20} />
              Add Friend
            </button>
          </div>

          {/* Friend List */}
          <div className="flex flex-wrap gap-4 mt-6">
            {friends.length === 0 ? (
              <p className="text-gray-400">No Friends Added Yet</p>
            ) : (
              friends.map((friend, index) => (
                <div
                  key={index}
                  className="bg-[#1e293b] px-4 py-3 rounded-2xl flex items-center gap-3 border border-white/10"
                >
                  <h2 className="font-semibold">{friend}</h2>

                  <button
                    onClick={() => handleDeleteFriend(friend)}
                    className="text-red-400 hover:text-red-500 transition-all"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Add Expense */}
        <div className="bg-[#0f172a] p-6 rounded-3xl border border-white/10">
          <h2 className="text-2xl font-bold mb-5">Add Expense</h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Select User */}
            <select
              value={paidBy}
              onChange={(e) => setPaidBy(e.target.value)}
              className="bg-[#1e293b] border border-white/10 rounded-xl px-4 py-3 outline-none"
            >
              <option value="">Who Paid?</option>

              {friends.map((friend, index) => (
                <option key={index} value={friend}>
                  {friend}
                </option>
              ))}
            </select>

            {/* Description */}
            <input
              type="text"
              placeholder="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="bg-[#1e293b] border border-white/10 rounded-xl px-4 py-3 outline-none"
            />

            {/* Amount */}
            <input
              type="number"
              placeholder="Amount"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="bg-[#1e293b] border border-white/10 rounded-xl px-4 py-3 outline-none"
            />

            {/* Button */}
            <button
              onClick={handleAddExpense}
              className="bg-green-500 hover:bg-green-600 rounded-xl flex items-center justify-center gap-2 font-semibold transition-all text-lg"
            >
              <Plus size={20} />
              Add
            </button>
          </div>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
          {/* Total Expense */}
          <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-6 rounded-3xl">
            <p className="text-white/80">Total Expense</p>

            <h2 className="text-4xl font-bold mt-2">₹{totalExpense}</h2>
          </div>

          {/* Per Person */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 p-6 rounded-3xl">
            <p className="text-white/80">Per Person Share</p>

            <h2 className="text-4xl font-bold mt-2">₹{perPerson.toFixed(0)}</h2>
          </div>
        </div>

        {/* Expense History */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-5">Expense History</h2>

          <div className="space-y-4">
            {expenses.length === 0 ? (
              <div className="bg-[#0f172a] p-6 rounded-2xl text-center text-gray-400">
                No Expenses Added Yet
              </div>
            ) : (
              expenses.map((item) => (
                <div
                  key={item.id}
                  className="bg-[#0f172a] p-5 rounded-2xl border border-white/5 flex items-center justify-between"
                >
                  {/* Left */}
                  <div>
                    <h2 className="text-lg font-semibold">{item.paidBy}</h2>

                    <p className="text-gray-400 text-sm">{item.description}</p>
                  </div>

                  {/* Right */}
                  <div className="flex items-center gap-4">
                    <h2 className="text-2xl font-bold text-cyan-400">
                      ₹{item.amount}
                    </h2>

                    <button
                      onClick={() => handleDeleteExpense(item.id)}
                      className="text-red-400 hover:text-red-500 transition-all"
                    >
                      <Trash2 size={22} />
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Settlement */}
        <div className="mt-10">
          <h2 className="text-2xl font-bold mb-5">Settlement</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {friends.length === 0 ? (
              <div className="bg-[#0f172a] p-6 rounded-2xl text-gray-400">
                Add friends to see settlement
              </div>
            ) : (
              friends.map((friend, index) => {
                const paid = balances[friend];
                const remaining = paid - perPerson;

                return (
                  <div
                    key={index}
                    className="bg-[#0f172a] p-6 rounded-2xl border border-white/10"
                  >
                    <h2 className="text-2xl font-bold">{friend}</h2>

                    <p className="text-gray-400 mt-3">Paid: ₹{paid}</p>

                    {/* Positive */}
                    {remaining > 0 ? (
                      <div className="flex items-center gap-2 mt-4 text-green-400 font-semibold text-lg">
                        <ArrowUpRight size={24} />

                        <span>Gets Back ₹{remaining.toFixed(0)}</span>
                      </div>
                    ) : (
                      <div className="flex items-center gap-2 mt-4 text-red-400 font-semibold text-lg">
                        <ArrowDownRight size={24} />

                        <span>
                          Needs To Pay ₹{Math.abs(remaining).toFixed(0)}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpenseTracker;
