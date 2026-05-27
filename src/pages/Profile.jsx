function Profile() {
  return (
    <div className="min-h-screen bg-gray-100 p-10">

      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-xl p-10">

        <div className="flex items-center gap-8">

          <div className="w-32 h-32 rounded-full bg-red-300 flex items-center justify-center text-5xl font-bold text-red-700">
            S
          </div>

          <div>

            <h1 className="text-5xl font-bold">
              Suresh
            </h1>

            <p className="text-gray-500 text-xl mt-2">
              Frontend Developer
            </p>

            <button className="mt-5 bg-red-500 text-white px-6 py-3 rounded-full font-bold">
              Edit Profile
            </button>

          </div>

        </div>

        <div className="mt-12">

          <h2 className="text-3xl font-bold mb-6">
            Saved Posts
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">

            <div className="bg-gray-100 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1506744038136-46273834b3fb"
                alt=""
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-2xl">
                  Mountain
                </h3>
              </div>
            </div>

            <div className="bg-gray-100 rounded-2xl overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e"
                alt=""
                className="w-full h-60 object-cover"
              />

              <div className="p-4">
                <h3 className="font-bold text-2xl">
                  Beach
                </h3>
              </div>
            </div>

          </div>

        </div>

      </div>

    </div>
  );
}

export default Profile;