import { Link } from "react-router-dom";

function Register() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white w-[400px] p-10 rounded-3xl shadow-xl">

        <h1 className="text-6xl text-red-500 font-bold text-center mb-6">
          Pinterest
        </h1>

        <h2 className="text-4xl font-bold text-center mb-8">
          Register
        </h2>

        <input
          type="text"
          placeholder="Enter Name"
          className="w-full border p-4 rounded-xl mb-4 outline-none"
        />

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full border p-4 rounded-xl mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full border p-4 rounded-xl mb-6 outline-none"
        />

        <button className="w-full bg-red-500 text-white p-4 rounded-xl font-bold text-xl hover:bg-red-600">
          Register
        </button>

        <p className="text-center mt-5 text-gray-500">
          Already have an account?

          <Link
            to="/login"
            className="text-red-500 font-bold ml-2"
          >
            Login
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Register;