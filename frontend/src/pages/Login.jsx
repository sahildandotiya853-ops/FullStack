import React from 'react';
import { useState } from 'react';
import { ToastContainer, toast } from 'react-toastify';
import { Link, useNavigate } from 'react-router-dom';

const Login = () => {
  const [data, setData] = useState({});
  const [passInput, setPassTnput] = useState('password');
  const navigate = useNavigate();

  const Leave = () => {
    setPassTnput("password");
  }

  const Enter = () => {
    setPassTnput("text");
  }

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };
  console.log(data);
  const handlerlogin = async (e) => {
    e.preventDefault();

    const { username, password } = data;
    if (!username && !password) return toast.warning("Please fill all the details");

    try {
      const res = await fetch("http://localhost:8000/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      const result = await res.json();
      console.log(result);
      if (!result.success) return toast.error(result.message);
      toast.success("Login Successful");
      localStorage.setItem("token", result.token);
      localStorage.setItem("user", JSON.stringify(result.user));

      setInterval(() => {
        navigate("/home");
      }, 1000);
    } catch (err) {
      console.log(err);
      toast.error("Something went wrong");
    }

  };
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 border border-slate-100">
        {/* Heading Section */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-slate-900">Welcome Back</h1>
          <p className="text-slate-500 mt-2">Please enter your details to login</p>
        </div>

        <form onSubmit={handlerlogin} className="space-y-6">
          {/* Email Field */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-slate-700 mb-1">
              Email Address
            </label>
            <input
              onChange={handleChange}
              type="email"
              id="email"
              name="email"
              placeholder="name@company.com"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all placeholder:text-slate-400"
              required
            />
          </div>

          {/* Password Field */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label htmlFor="password" className="block text-sm font-medium text-slate-700">
                Password
              </label>
              <a href="#" className="text-xs text-blue-600 hover:underline">Forgot password?</a>
            </div>
            <input
              onChange={handleChange}
              type={passInput}
              id="password"
              name="password"
              onMouseEnter={Enter}
              onMouseLeave={Leave}
              placeholder="••••••••"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
              required
            />
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition-all active:scale-[0.98] shadow-lg shadow-blue-200"
          >
            Login
          </button>

          {/* Footer Link */}
          <div className="text-center mt-6">
            <p className="text-slate-600 text-sm">
              Don't have an account?{" "}
              <Link
                to={"/signup"}
                className="text-blue-600 font-semibold hover:text-blue-700 underline-offset-4 hover:underline"
              >
                Sign up for free
              </Link>
            </p>
          </div>
        </form>
      </div>
      <ToastContainer />
    </div>
  );
};

export default Login;