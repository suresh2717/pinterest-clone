import { Link } from "react-router-dom";

function Login() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">

      <div className="bg-white p-10 rounded-3xl shadow-xl w-[400px]">

        <h1 className="text-5xl font-bold text-red-500 text-center mb-8">
          Pinterest
        </h1>

        <h2 className="text-3xl font-bold text-center mb-6">
          Login
        </h2>

        <input
          type="email"
          placeholder="Enter Email"
          className="w-full p-4 border rounded-xl mb-4 outline-none"
        />

        <input
          type="password"
          placeholder="Enter Password"
          className="w-full p-4 border rounded-xl mb-6 outline-none"
        />

        <button
          className="w-full bg-red-500 text-white p-4 rounded-xl text-xl font-bold hover:bg-red-600 duration-300"
        >
          Login
        </button>

        <p className="text-center mt-5 text-gray-500">
          Don't have an account?

          <Link
            to="/register"
            className="text-red-500 font-bold ml-2"
          >
            Register
          </Link>

        </p>

      </div>

    </div>
  );
}

export default Login;