import Navbar from "../components/Navbar";

function Dashboard() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-100 to-slate-200">

      <Navbar/>

      <div className="max-w-7xl mx-auto grid grid-cols-12 gap-6 p-6">

        {/* LEFT PROFILE CARD */}

        <div className="col-span-3">

          <div className="bg-white rounded-2xl shadow-lg p-6 text-center">

            <img
              src="https://i.pravatar.cc/100"
              className="w-20 h-20 rounded-full mx-auto border-4 border-blue-500"
            />

            <h2 className="mt-3 text-lg font-bold text-gray-800">
              Lohith
            </h2>

            <p className="text-gray-500 text-sm">
              Film Director
            </p>

            <div className="mt-6 space-y-2 text-sm">

              <p className="hover:text-blue-600 cursor-pointer font-medium">
                My Projects
              </p>

              <p className="hover:text-blue-600 cursor-pointer font-medium">
                Saved Projects
              </p>

              <p className="hover:text-blue-600 cursor-pointer font-medium">
                Applications
              </p>

            </div>

          </div>

        </div>

        {/* CENTER FEED */}

        <div className="col-span-6 space-y-6">

          {[1,2,3].map((post)=>(
            <div
              key={post}
              className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition"
            >

              <div className="flex items-center gap-3">

                <img
                  src="https://i.pravatar.cc/40"
                  className="w-10 h-10 rounded-full"
                />

                <div>
                  <h3 className="font-bold text-gray-800">
                    Short Film Project
                  </h3>

                  <p className="text-gray-500 text-sm">
                    Looking for Actor & Editor
                  </p>

                </div>

              </div>

              <p className="mt-4 text-gray-700 leading-relaxed">
                We are producing a thriller short film and looking
                for passionate actors and editors to collaborate
                with our creative team.
              </p>

              <div className="flex gap-4 mt-4">

                <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700">
                  Apply
                </button>

                <button className="text-gray-600 hover:text-black">
                  Comment
                </button>

              </div>

            </div>
          ))}

        </div>

        {/* RIGHT PANEL */}

        <div className="col-span-3">

          <div className="bg-white rounded-2xl shadow-lg p-6">

            <h3 className="font-bold text-gray-800 mb-4">
              Trending Creators
            </h3>

            {[1,2,3].map((user)=>(
              <div
                key={user}
                className="flex items-center gap-3 mb-4"
              >

                <img
                  src="https://i.pravatar.cc/40"
                  className="w-10 h-10 rounded-full"
                />

                <div>
                  <p className="font-semibold text-gray-800">
                    Film Editor
                  </p>

                  <p className="text-gray-500 text-sm">
                    10 Projects
                  </p>
                </div>

              </div>
            ))}

          </div>

        </div>

      </div>

    </div>
  );
}

export default Dashboard;