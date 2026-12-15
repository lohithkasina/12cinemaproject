const ProjectCard = ({ title, role }) => {
  return (
    <div className="bg-white/70 backdrop-blur-lg border border-white/30 rounded-2xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300">
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-gray-600">Looking for: {role}</p>
      <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
        Apply
      </button>
    </div>
  );
};

export default ProjectCard;