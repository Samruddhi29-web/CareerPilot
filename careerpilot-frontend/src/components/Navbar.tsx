import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex flex-wrap items-center justify-between">
        {/* CareerPilot Logo */}
        <div className="text-2xl font-bold text-indigo-700">CareerPilot</div>

        {/* Navigation Links */}
        <div className="order-3 flex w-full items-center justify-center gap-6 py-3 text-sm text-slate-600 md:order-none md:w-auto md:py-0 md:text-base">
          <Link to="/">Home</Link>
          <a href="#features">Features</a>
          <a href="#how-it-works">How It Works</a>
        </div>

        {/* Authentication Buttons */}
        <div className="flex items-center gap-4">
          <Link
            to="/login"
            className="text-slate-700 font-medium hover:text-indigo-600"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-indigo-600 text-white px-5 py-2.5 rounded-lg font-medium hover:bg-indigo-700 transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
