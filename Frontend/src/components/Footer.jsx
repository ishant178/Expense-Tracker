const Footer = () => {
  return (
    <footer className="bg-[#0f172a] border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {/* Brand */}
          <div>
            <h2 className="text-2xl font-bold text-white">
              ExpenseSplitter 🧾
            </h2>

            <p className="text-gray-400 mt-4 leading-7 text-sm sm:text-base">
              Manage trip expenses easily with friends. Track payments, split
              bills, and know who owes whom in real-time.
            </p>
          </div>

          {/* Features */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">Features</h2>

            <ul className="space-y-3">
              {[
                "Add Unlimited Friends",
                "Split Expenses Equally",
                "Expense History",
                "Real-time Settlement",
                "Mobile Responsive UI",
              ].map((item, index) => (
                <li
                  key={index}
                  className="text-gray-400 hover:text-cyan-400 cursor-pointer transition-all duration-300 relative group w-fit"
                >
                  {item}

                  {/* Hover Line */}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                </li>
              ))}
            </ul>
          </div>

          {/* App Info */}
          <div>
            <h2 className="text-xl font-semibold text-white mb-4">
              App Information
            </h2>

            <ul className="space-y-3">
              {[
                "Built with React JS",
                "Styled using Tailwind CSS",
                "Smart Expense Calculation",
                "Easy Friend Management",
                "Beginner Friendly Project",
              ].map((item, index) => (
                <li
                  key={index}
                  className="text-gray-400 hover:text-cyan-400 cursor-pointer transition-all duration-300 relative group w-fit"
                >
                  {item}

                  {/* Hover Line */}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 mt-10 pt-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-5">
            {/* Left */}
            <p className="text-gray-400 text-sm text-center md:text-left">
              © 2026 ExpenseSplitter. All Rights Reserved.
            </p>

            {/* Right */}
            <div className="flex flex-wrap items-center justify-center gap-5 text-sm text-gray-400">
              {["Privacy Policy", "Terms & Conditions", "Contact"].map(
                (item, index) => (
                  <button
                    key={index}
                    className="hover:text-cyan-400 transition-all duration-300 relative group"
                  >
                    {item}

                    {/* Hover Line */}
                    <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                  </button>
                ),
              )}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
