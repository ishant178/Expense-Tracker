// import { useState } from "react";
// import { Menu, X, Bell, Search, User, Wallet } from "lucide-react";

// const Header = () => {
//   const [mobileMenu, setMobileMenu] = useState(false);

//   return (
//     <header className="w-full sticky top-0 z-50 bg-[#0f172a]/95 backdrop-blur-md border-b border-white/10">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Navbar */}
//         <div className="flex items-center justify-between h-16">
//           {/* Logo */}
//           <div className="flex items-center gap-2 cursor-pointer">
//             <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-xl shadow-lg shadow-cyan-500/30">
//               <Wallet className="text-white w-5 h-5" />
//             </div>

//             <div>
//               <h1 className="text-white text-lg sm:text-xl font-bold tracking-wide">
//                 Expense Tracker
//               </h1>

//               <p className="text-gray-400 text-[10px] sm:text-xs">
//                 Smart Finance Manager
//               </p>
//             </div>
//           </div>

//           {/* Desktop Menu */}
//           <nav className="hidden md:flex items-center gap-8">
//             {["Dashboard", "Analytics", "Transactions", "Reports"].map(
//               (item, index) => (
//                 <a
//                   key={index}
//                   href="#"
//                   className="text-gray-300 hover:text-white transition-all duration-300 relative group"
//                 >
//                   {item}

//                   <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
//                 </a>
//               ),
//             )}
//           </nav>

//           {/* Right Section */}
//           <div className="hidden md:flex items-center gap-4">
//             {/* Search */}
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 className="bg-white/10 text-white placeholder-gray-400 rounded-full py-2 pl-10 pr-4 outline-none border border-white/10 focus:border-cyan-400 transition-all w-52"
//               />

//               <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
//             </div>
//           </div>

//           {/* Mobile Menu Button */}
//           <button
//             onClick={() => setMobileMenu(!mobileMenu)}
//             className="md:hidden text-white"
//           >
//             {mobileMenu ? (
//               <X className="w-7 h-7" />
//             ) : (
//               <Menu className="w-7 h-7" />
//             )}
//           </button>
//         </div>

//         {/* Mobile Menu */}
//         <div
//           className={`md:hidden overflow-hidden transition-all duration-500 ${
//             mobileMenu ? "max-h-[500px] opacity-100 py-4" : "max-h-0 opacity-0"
//           }`}
//         >
//           {/* Mobile Search */}
//           <div className="relative mb-5">
//             <input
//               type="text"
//               placeholder="Search..."
//               className="w-full bg-white/10 text-white placeholder-gray-400 rounded-full py-3 pl-11 pr-4 outline-none border border-white/10 focus:border-cyan-400"
//             />

//             <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
//           </div>

//           {/* Mobile Links */}
//           <nav className="flex flex-col gap-3">
//             {["Dashboard", "Analytics", "Transactions", "Reports"].map(
//               (item, index) => (
//                 <a
//                   key={index}
//                   href="#"
//                   className="text-gray-300 hover:text-white hover:bg-white/10 transition-all duration-300 py-3 px-4 rounded-xl"
//                 >
//                   {item}
//                 </a>
//               ),
//             )}
//           </nav>
//         </div>
//       </div>
//     </header>
//   );
// };

// export default Header;

import { useState } from "react";
import { Menu, X, Search, Wallet } from "lucide-react";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  return (
    <header className="w-full sticky top-0 z-50 bg-[#0f172a]/95 backdrop-blur-md border-b border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navbar */}
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer">
            <div className="bg-gradient-to-r from-cyan-500 to-blue-600 p-2 rounded-xl shadow-lg shadow-cyan-500/30">
              <Wallet className="text-white w-5 h-5" />
            </div>

            <div>
              <h1 className="text-white text-lg sm:text-xl font-bold tracking-wide">
                Expense Tracker
              </h1>

              <p className="text-gray-400 text-[10px] sm:text-xs">
                Smart Finance Manager
              </p>
            </div>
          </div>

          {/* Desktop Menu */}
          <nav className="hidden md:flex items-center gap-8">
            {["Dashboard", "Analytics", "Transactions", "Reports"].map(
              (item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white transition-all duration-300 relative group"
                >
                  {item}

                  {/* Hover Line */}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
                </a>
              ),
            )}
          </nav>

          {/* Right Section */}
          <div className="hidden md:flex items-center gap-4">
            {/* Search */}
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="bg-white/10 text-white placeholder-gray-400 rounded-full py-2 pl-10 pr-4 outline-none border border-white/10 focus:border-cyan-400 transition-all w-52"
              />

              <Search className="absolute left-3 top-2.5 text-gray-400 w-4 h-4" />
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenu(!mobileMenu)}
            className="md:hidden text-white"
          >
            {mobileMenu ? (
              <X className="w-7 h-7" />
            ) : (
              <Menu className="w-7 h-7" />
            )}
          </button>
        </div>

        {/* Mobile Menu */}
        <div
          className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${
            mobileMenu ? "max-h-[500px] opacity-100 py-4" : "max-h-0 opacity-0"
          }`}
        >
          {/* Mobile Search */}
          <div className="relative mb-5">
            <input
              type="text"
              placeholder="Search..."
              className="w-full bg-white/10 text-white placeholder-gray-400 rounded-full py-3 pl-11 pr-4 outline-none border border-white/10 focus:border-cyan-400"
            />

            <Search className="absolute left-4 top-3.5 text-gray-400 w-5 h-5" />
          </div>

          {/* Mobile Links */}
          <nav className="flex flex-col gap-3">
            {["Dashboard", "Analytics", "Transactions", "Reports"].map(
              (item, index) => (
                <a
                  key={index}
                  href="#"
                  className="text-gray-300 hover:text-white transition-all duration-300 py-3 px-4 rounded-xl relative group overflow-hidden"
                >
                  {item}

                  {/* Hover Line */}
                  <span className="absolute left-4 bottom-2 w-0 h-[2px] bg-cyan-400 transition-all duration-300 group-hover:w-[70%]"></span>
                </a>
              ),
            )}
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
