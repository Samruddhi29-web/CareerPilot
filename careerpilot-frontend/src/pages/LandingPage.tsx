import {
  FileSearch,
  BriefcaseBusiness,
  MessagesSquare,
  Map,
} from "lucide-react";

import FeatureCard from "../components/FeatureCard";

function LandingPage() {
  return (
    <main className="bg-slate-50">
      {/* Hero Section */}
      <section className="min-h-[80vh] flex flex-col items-center justify-center text-center px-6 py-20">
        <span className="mb-6 rounded-full bg-indigo-100 px-4 py-2 text-sm font-medium text-indigo-700">
          AI-Powered Career Platform
        </span>

        <h1 className="max-w-4xl text-4xl font-bold tracking-tight text-slate-900 md:text-6xl">
          Your Career Journey,
          <span className="text-indigo-600"> Powered by AI.</span>
        </h1>

        <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-600">
          Analyze your resume, prepare for interviews, track job applications
          and build your personalized learning roadmap — all in one place.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <button className="rounded-lg bg-indigo-600 px-7 py-3.5 font-semibold text-white shadow-md transition hover:bg-indigo-700">
            Get Started Free
          </button>

          <button className="rounded-lg border border-slate-300 bg-white px-7 py-3.5 font-semibold text-slate-700 transition hover:bg-slate-100">
            Explore Features
          </button>
        </div>

        <p className="mt-5 text-sm text-slate-500">
          Your career growth starts with one step.
        </p>
      </section>

      {/* Features Section */}
      <section id="features" className="bg-white px-6 py-20">
        <div className="mx-auto max-w-7xl">
          {/* Section Heading */}
          <div className="mb-12 text-center">
            <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
              Features
            </span>

            <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
              Everything You Need to Grow Your Career
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-slate-600">
              From resume analysis to interview preparation, CareerPilot gives
              you the tools to move forward with confidence.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            <FeatureCard
              icon={FileSearch}
              title="Resume Analyzer"
              description="Analyze your resume, identify missing skills, and discover how well it matches your target job."
            />

            <FeatureCard
              icon={BriefcaseBusiness}
              title="Job Application Tracker"
              description="Manage your job applications, track interview stages, and never miss an important follow-up."
            />

            <FeatureCard
              icon={MessagesSquare}
              title="AI Interview Preparation"
              description="Practice technical and HR interview questions and improve your answers with AI-powered feedback."
            />

            <FeatureCard
              icon={Map}
              title="Personalized Learning Roadmap"
              description="Identify skill gaps and follow a personalized learning plan to achieve your career goals."
            />
          </div>
        </div>
      </section>
    </main>
  );
}

export default LandingPage;
