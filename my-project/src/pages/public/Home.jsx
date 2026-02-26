import React, { useState, useEffect } from "react";
import "./Home.css";
import { Search, MapPin, Briefcase, GraduationCap, ArrowRight, Star, TrendingUp, Users, CheckCircle2, LayoutDashboard, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import mockJobs from "../../data/mockJobs";
import { useAuth } from "../../context/AuthContext";
import { useApplications } from "../../context/ApplicationContext";
import { useJobs } from "../../context/JobContext";

const Home = () => {
  const { user } = useAuth();
  const { applications, fetchApplications } = useApplications();
  const { jobs } = useJobs();
  const [featuredJobs, setFeaturedJobs] = useState([]);

  useEffect(() => {
    if (user) {
      fetchApplications(user.role);
    }
  }, [user]);

  useEffect(() => {
    // Disconnected from backend, using mock data for featured jobs
    setFeaturedJobs(mockJobs.slice(0, 3));
  }, []);

  const userStats = React.useMemo(() => {
    if (!user) return null;

    if (user.role === 'candidate') {
      const myApps = applications.filter(app => app.email === user.email);
      return [
        { label: "Total Applications", value: myApps.length, text: "text-brand-600", icon: <Briefcase size={18} /> },
        { label: "Shortlisted Roles", value: myApps.filter(a => a.status === 'Shortlisted').length, text: "text-emerald-600", icon: <CheckCircle2 size={18} /> },
        { label: "Pending Review", value: myApps.filter(a => a.status === 'Pending').length, text: "text-amber-600", icon: <Clock size={18} /> },
      ];
    } else {
      const myJobs = jobs.filter(job => job.employerId === user.id || job.postedBy === user.email);
      return [
        { label: "Total Job Posts", value: myJobs.length, text: "text-brand-600" },
        { label: "Total Applications", value: applications.length, text: "text-emerald-600" },
        { label: "Active Hirsch", value: myJobs.length, text: "text-violet-600" },
      ];
    }
  }, [user, applications, jobs]);

  return (
    <div className="min-h-screen bg-white text-slate-900">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-full -z-10">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-50 rounded-full blur-3xl opacity-60 animate-pulse" />
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-indigo-50 rounded-full blur-3xl opacity-60" />
        </div>

        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-2 gap-12 items-center">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-50 border border-brand-100 text-brand-700 text-sm font-semibold mb-6 animate-fade-in">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-brand-600"></span>
              </span>
              India's Smartest Job Platform
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-display font-bold leading-[1.1] mb-6 tracking-tight">
              {user ? (
                <>Welcome Back, <span className="gradient-text">{user.name.split(' ')[0]}</span></>
              ) : (
                <>Launch Your <span className="gradient-text">Dream Career</span> Today.</>
              )}
            </h1>

            <p className="text-lg sm:text-xl text-slate-600 mb-10 leading-relaxed">
              {user?.role === 'candidate'
                ? "Your applications are being reviewed. Explore more opportunities to increase your chances of landing that dream job."
                : user?.role === 'employer'
                  ? "Manage your listings, review applications, and hire the best talent from our pool of verified professionals."
                  : "Discover verified opportunities from India's top companies. Track applications, manage interviews, and land your next role — all in one place."}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 mb-12">
              <Link
                to="/jobs"
                className="group flex items-center justify-center gap-2 px-8 py-4 bg-brand-600 text-white rounded-2xl font-semibold hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-200 transition-all active:scale-95"
              >
                {user?.role === 'employer' ? 'Browse Candidates' : 'Find My Next Role'}
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              {!user ? (
                <Link
                  to="/register"
                  className="flex items-center justify-center px-8 py-4 bg-white text-slate-700 border border-slate-200 rounded-2xl font-semibold hover:bg-slate-50 transition-all"
                >
                  Join as Employer
                </Link>
              ) : (
                <Link
                  to={user.role === 'employer' ? "/dashboard" : "/candidate-dashboard"}
                  className="flex items-center justify-center gap-2 px-8 py-4 bg-slate-900 text-white rounded-2xl font-semibold hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                >
                  <LayoutDashboard size={20} />
                  My Dashboard
                </Link>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-y-4 gap-x-6 text-sm text-slate-500 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                Verified Listings
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                Fast Applications
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 size={18} className="text-emerald-500" />
                Real-time Tracking
              </div>
            </div>
          </div>

          <div className="relative hidden lg:block">
            <div className="relative z-10 bg-white p-8 rounded-[2rem] shadow-2xl border border-slate-100 rotate-2 hover:rotate-0 transition-transform duration-500">
              <div className="flex items-center justify-between mb-8">
                <h4 className="font-display font-bold text-lg">Application Stats</h4>
                <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center text-slate-400">
                  <TrendingUp size={20} />
                </div>
              </div>

              <div className="space-y-6">
                {(userStats || [
                  { label: "Active Applications", value: "24", text: "text-brand-600", icon: <Briefcase size={18} /> },
                  { label: "Interviews Scheduled", value: "05", text: "text-emerald-600", icon: <GraduationCap size={18} /> },
                  { label: "Job Offers", value: "02", text: "text-violet-600", icon: <Star size={18} /> },
                ]).map((stat, i) => (
                  <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-100 group hover:bg-white hover:shadow-md transition-all">
                    <div className="flex items-center gap-3">
                      <div className={`w-9 h-9 rounded-xl flex items-center justify-center bg-white shadow-sm border border-slate-50 ${stat.text}`}>
                        {stat.icon}
                      </div>
                      <span className="font-semibold text-slate-600 truncate max-w-[140px]">{stat.label}</span>
                    </div>
                    <span className={`text-2xl font-display font-bold ${stat.text}`}>
                      {stat.value < 10 && typeof stat.value === 'number' ? `0${stat.value}` : stat.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-8 p-4 rounded-2xl bg-brand-600 text-white flex items-center justify-between shadow-lg shadow-brand-200">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
                    <Star size={18} />
                  </div>
                  <span className="font-semibold">Match Score: 98%</span>
                </div>
                <div className="text-xs font-bold uppercase tracking-wider bg-white/20 px-2 py-1 rounded">Excellent</div>
              </div>
            </div>

            {/* Decorative circles */}
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-indigo-100 rounded-full blur-2xl opacity-60 -z-10" />
            <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-brand-100 rounded-full blur-2xl opacity-60 -z-10" />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-12 border-y border-slate-100 bg-slate-50/30">
        <div className="max-w-7xl mx-auto px-6">
          <p className="text-center text-sm font-semibold text-slate-400 uppercase tracking-[0.2em] mb-8">
            Trusted by Industry Leaders
          </p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 grayscale opacity-40 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
            {["TechNova", "CloudSphere", "DataBridge", "NextGen", "SecureIT"].map(brand => (
              <span key={brand} className="text-xl md:text-2xl font-display font-bold text-slate-400">{brand}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Jobs */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
            <div>
              <h2 className="text-4xl font-display font-bold mb-4">Featured Opportunities</h2>
              <p className="text-slate-600 max-w-xl">
                Explore hand-picked roles from top-tier companies that match your profile.
              </p>
            </div>
            <Link to="/jobs" className="group flex items-center gap-2 font-semibold text-brand-600">
              View All Jobs
              <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {featuredJobs.map((job) => (
              <div
                key={job.id}
                className="group p-8 rounded-[2rem] bg-white border border-slate-100 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-50 hover:-translate-y-1 transition-all duration-300"
              >
                <div className="flex justify-between items-start mb-6">
                  <div className="w-14 h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
                    {job.company[0]}
                  </div>
                  <span className="px-3 py-1 rounded-full bg-slate-100 text-slate-600 text-xs font-bold uppercase tracking-wider">
                    {job.type}
                  </span>
                </div>

                <h3 className="text-xl font-display font-bold mb-2 group-hover:text-brand-600 transition-colors">
                  {job.title}
                </h3>
                <p className="text-slate-600 mb-6 flex items-center gap-2">
                  <span className="font-semibold text-slate-900">{job.company}</span>
                  <span className="text-slate-300">•</span>
                  <span>{job.location}</span>
                </p>

                <div className="flex items-center justify-between pt-6 border-t border-slate-50">
                  <div className="flex flex-col">
                    <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Salary</span>
                    <span className="font-bold text-slate-900">{job.salary}</span>
                  </div>
                  <button className="px-5 py-2.5 bg-brand-50 text-brand-700 text-sm font-bold rounded-xl group-hover:bg-brand-600 group-hover:text-white transition-all">
                    Apply Now
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 md:py-24 bg-slate-900 text-white md:rounded-[4rem] mx-0 md:mx-6 my-12">
        <div className="max-w-7xl mx-auto px-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-12">
          {[
            { label: "Active Listings", value: "12,000+", icon: <Briefcase /> },
            { label: "Companies", value: "5,000+", icon: <Users /> },
            { label: "Successful Placements", value: "50,000+", icon: <GraduationCap /> },
          ].map((stat, i) => (
            <div key={i} className="text-center space-y-4">
              <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center mx-auto text-brand-400">
                {stat.icon}
              </div>
              <h3 className="text-4xl font-display font-bold tracking-tight">{stat.value}</h3>
              <p className="text-slate-400 font-medium">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-20">
            <h2 className="text-4xl font-display font-bold mb-4">Your Path to Success</h2>
            <p className="text-slate-600 text-lg">
              Landing your dream job has never been this simple and intuitive.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-12">
            {[
              {
                step: "01",
                title: user ? "Optimize Your Profile" : "Build Your Profile",
                desc: user
                  ? "Refine your professional profile with your latest achievements to stand out to recruiters."
                  : "Sign up and create a professional profile showcasing your skills and experience."
              },
              {
                step: "02",
                title: "Smart Matching",
                desc: "Our AI-driven system finds the best-fit opportunities tailored to your career goals."
              },
              {
                step: "03",
                title: user ? "Track Applications" : "Get Hired",
                desc: user
                  ? "Monitor your status in real-time and manage upcoming interviews from your dashboard."
                  : "Apply with one click and track your interview progress directly on Job Sprint."
              },
            ].map((item, i) => (
              <div key={i} className="relative p-8 rounded-[2rem] bg-slate-50 border border-slate-100">
                <span className="block text-6xl font-display font-black text-brand-100 mb-6">{item.step}</span>
                <h3 className="text-xl font-display font-bold mb-4">{item.title}</h3>
                <p className="text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <footer className="py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <Link to="/" className="text-2xl font-display font-bold text-slate-900">
            Job<span className="text-brand-600">Sprint</span>
          </Link>
          <div className="text-slate-400 text-sm font-medium">
            © {new Date().getFullYear()} Job Sprint. All rights reserved. Built for major project.
          </div>
          <div className="flex gap-8 text-sm font-semibold text-slate-600">
            <Link to="#" className="hover:text-brand-600">Privacy Policy</Link>
            <Link to="#" className="hover:text-brand-600">Terms of Service</Link>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;

