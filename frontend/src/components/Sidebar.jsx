import { Home, User, Film, Plus } from "lucide-react";
import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 bg-white shadow-lg p-6">

      <h1 className="text-xl font-bold mb-10">
        🎬 CinemaHub
      </h1>

      <nav className="space-y-6">

        <Link
          to="/dashboard"
          className="flex items-center gap-3 text-gray-700 hover:text-black"
        >
          <Home size={18}/>
          Dashboard
        </Link>

        <Link
          to="/profile"
          className="flex items-center gap-3 text-gray-700 hover:text-black"
        >
          <User size={18}/>
          Profile
        </Link>

        <Link
          to="/projects"
          className="flex items-center gap-3 text-gray-700 hover:text-black"
        >
          <Film size={18}/>
          Projects
        </Link>

        <Link
          to="/create-project"
          className="flex items-center gap-3 text-gray-700 hover:text-black"
        >
          <Plus size={18}/>
          Post Project
        </Link>

      </nav>

    </div>
  );
};

export default Sidebar;