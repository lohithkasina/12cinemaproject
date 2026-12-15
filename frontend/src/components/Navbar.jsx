import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Bell, Search } from "lucide-react";

const Navbar = () => {
  const navigate = useNavigate();

const handleLogout = () => {
  localStorage.removeItem("user");
  navigate("/login");
};
  const [open, setOpen] = useState(false);

  return (
    <div className="sticky top-0 z-50 backdrop-blur-lg bg-white/70 border-b border-white/40 shadow-md">
      <div className="flex justify-between items-center px-8 py-4">

        {/* Logo */}
        <div className="flex items-center space-x-3">
          <span className="text-2xl">🎬</span>
          <h1 className="text-xl font-bold text-slate-800 tracking-wide">
            Cinema Collabration Hub
          </h1>
          <button onClick={handleLogout}className="bg-red-500 text-white px-4 py-1 rounded-lg hover:bg-red-600"
>
  Logout</button>
        </div>

        {/* Search Bar */}
        <div className="hidden md:flex items-center bg-white rounded-xl px-4 py-2 shadow-sm w-96">
          <Search className="w-4 h-4 text-slate-400 mr-2" />
          <input
            type="text"
            placeholder="Search projects..."
            className="w-full outline-none text-sm bg-transparent"
          />
        </div>

        {/* Right Section */}
        <div className="flex items-center space-x-6">

          {/* Notification */}
          <div className="relative cursor-pointer">
            <Bell className="w-5 h-5 text-slate-600 hover:text-blue-600 transition" />
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs px-1 rounded-full">
              3
            </span>
          </div>

          {/* Profile */}
          <div className="relative">
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-10 h-10 rounded-full cursor-pointer border-2 border-white shadow"
              onClick={() => setOpen(!open)}
            />

            {open && (
              <div className="absolute right-0 mt-3 w-48 bg-white rounded-xl shadow-lg border p-2">
                <div className="px-4 py-2 hover:bg-slate-100 rounded-lg cursor-pointer">
                  Profile
                </div>
                <div className="px-4 py-2 hover:bg-slate-100 rounded-lg cursor-pointer">
                  My Projects
                </div>
                <div className="px-4 py-2 hover:bg-slate-100 rounded-lg cursor-pointer">
                  Settings
                </div>
                <div className="px-4 py-2 hover:bg-red-100 text-red-600 rounded-lg cursor-pointer">
                  Logout
                </div>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};

export default Navbar;