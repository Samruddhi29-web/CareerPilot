import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="bg-slate-900 px-6 py-12 text-white">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 md:grid-cols-3">
        {/* Brand Section */}
        <div>
          <h2 className="text-2xl font-bold text-white">CareerPilot</h2>

          <p className="mt-4 max-w-sm text-sm leading-6 text-slate-400">
            Your AI-powered career companion. Analyze your resume, prepare for
            interviews, and take control of your career journey.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold">Quick Links</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <Link to="/" className="hover:text-white">
              Home
            </Link>

            <a href="#features" className="hover:text-white">
              Features
            </a>

            <a href="#how-it-works" className="hover:text-white">
              How It Works
            </a>
          </div>
        </div>

        {/* Product Section */}
        <div>
          <h3 className="text-lg font-semibold">Our Platform</h3>

          <div className="mt-4 flex flex-col gap-3 text-sm text-slate-400">
            <span>Resume Analyzer</span>
            <span>Job Application Tracker</span>
            <span>AI Interview Preparation</span>
            <span>Learning Roadmap</span>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="mx-auto mt-10 max-w-7xl border-t border-slate-700 pt-6 text-center text-sm text-slate-400">
        © {new Date().getFullYear()} CareerPilot. All rights reserved.
      </div>
    </footer>
  );
}

export default Footer;
