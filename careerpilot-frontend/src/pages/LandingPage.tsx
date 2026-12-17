import {
  FileSearch,
  BriefcaseBusiness,
  MessagesSquare,
  Map,
} from "lucide-react";

import FeatureCard from "../components/FeatureCard";

import Footer from "../components/Footer";

function LandingPage() {
  return (
    <>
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
        {/* How It Works Section */}
        <section id="how-it-works" className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-7xl">
            {/* Section Heading */}
            <div className="mb-14 text-center">
              <span className="text-sm font-semibold uppercase tracking-wider text-indigo-600">
                How It Works
              </span>

              <h2 className="mt-3 text-3xl font-bold text-slate-900 md:text-4xl">
                Start Your Career Journey in 3 Simple Steps
              </h2>

              <p className="mx-auto mt-4 max-w-2xl text-slate-600">
                CareerPilot simplifies your job preparation journey so you can
                focus on achieving your career goals.
              </p>
            </div>
          </div>
          {/* Steps Container */}
          <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
            {/* Step 1 */}
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-600">
                01
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Create Your Profile
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Build your career profile, upload your resume, and tell
                CareerPilot about your career goals.
              </p>
            </div>

            {/* Step 2 */}
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-purple-100 text-xl font-bold text-purple-600">
                02
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Get AI-Powered Insights
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Discover skill gaps, analyze your resume, and practice for
                upcoming interviews.
              </p>
            </div>

            {/* Step 3 */}
            <div className="rounded-xl border border-slate-200 bg-white p-8 text-center shadow-sm">
              <div className="mx-auto mb-5 flex h-14 w-14 items-center justify-center rounded-full bg-green-100 text-xl font-bold text-green-600">
                03
              </div>

              <h3 className="text-lg font-semibold text-slate-900">
                Track Your Growth
              </h3>

              <p className="mt-3 text-sm leading-6 text-slate-600">
                Follow your personalized learning roadmap, manage applications,
                and track your progress.
              </p>
            </div>
          </div>
        </section>

        {/* Call To Action Section */}
        <section className="bg-slate-50 px-6 py-20">
          <div className="mx-auto max-w-5xl rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-700 px-8 py-14 text-center shadow-lg md:px-16">
            <h2 className="text-3xl font-bold text-white md:text-4xl">
              Ready to Take the Next Step in Your Career?
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-indigo-100">
              Let CareerPilot help you prepare smarter, build confidence, and
              achieve your career goals.
            </p>

            <button
              type="button"
              className="mt-8 rounded-lg bg-white px-8 py-3 font-semibold text-indigo-700 shadow-sm transition hover:bg-indigo-50"
            >
              Get Started Free
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

export default LandingPage;
