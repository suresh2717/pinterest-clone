import { Link } from "react-router-dom";

function Home() {

  const images = [
    {
      title: "Mountain",
      desc: "Beautiful mountain wallpaper",
      img: "https://images.unsplash.com/photo-1506744038136-46273834b3fb",
    },

    {
      title: "Beach",
      desc: "Beautiful beach wallpaper",
      img: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e",
    },

    {
      title: "Road Trip",
      desc: "Adventure road inspiration",
      img: "https://images.unsplash.com/photo-1501785888041-af3ef285b470",
    },

    {
      title: "Forest",
      desc: "Nature forest wallpaper",
      img: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e",
    },

    {
      title: "Workspace",
      desc: "Modern office setup",
      img: "https://images.unsplash.com/photo-1497366754035-f200968a6e72",
    },

    {
      title: "Nature",
      desc: "Beautiful nature wallpaper",
      img: "https://images.unsplash.com/photo-1493246507139-91e8fad9978e",
    },
  ];

  return (
    <div className="bg-gray-100 min-h-screen p-5">

      {/* Navbar */}
      <div className="bg-white rounded-full px-6 py-4 flex items-center justify-between shadow-md sticky top-0 z-50">

        <div className="flex items-center gap-5">

          <h1 className="text-4xl font-bold text-red-500">
            Pinterest
          </h1>

          <button className="bg-gray-800 text-white px-6 py-3 rounded-full font-semibold">
            Home
          </button>

          <Link
            to="/profile"
            className="font-semibold text-lg"
          >
            Profile
          </Link>

          <Link
            to="/login"
            className="font-semibold text-lg"
          >
            Login
          </Link>

        </div>

        <input
          type="text"
          placeholder="Search for inspiration"
          className="bg-gray-100 px-5 py-3 rounded-full w-[40%] outline-none"
        />

        <div className="w-12 h-12 rounded-full bg-red-200 flex items-center justify-center font-bold text-red-700">
          S
        </div>

      </div>

      {/* Pinterest Cards */}
      <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-5 mt-8">

        {images.map((item, index) => (

          <div
            key={index}
            className="bg-white rounded-3xl overflow-hidden shadow-lg mb-5 break-inside-avoid hover:scale-105 duration-300"
          >

            <img
              src={item.img}
              alt={item.title}
              className="w-full object-cover"
            />

            <div className="p-4">

              <h2 className="text-3xl font-bold">
                {item.title}
              </h2>

              <p className="text-gray-500 mt-2 text-lg">
                {item.desc}
              </p>

            </div>

          </div>

        ))}

      </div>

    </div>
  );
}

export default Home;