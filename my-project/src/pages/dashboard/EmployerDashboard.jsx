import { useJobs } from "../../context/JobContext";
import { useApplications } from "../../context/ApplicationContext";
import { useState, useMemo, useEffect } from "react";
import {
  LayoutDashboard,
  Briefcase,
  Users,
  Settings,
  PlusCircle,
  Search,
  Bell,
  MoreVertical,
  ArrowUpRight,
  TrendingUp,
  MapPin,
  Clock,
  UserCheck,
  Calendar,
  Trash2,
  Power,
  Check,
  X,
  FileText
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const EmployerDashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();
  const { jobs, updateJobStatus, deleteJob } = useJobs();
  const { applications, updateApplicationStatus, fetchApplications } = useApplications();
  const [activeTab, setActiveTab] = useState("overview");
  const [responseSearchTerm, setResponseSearchTerm] = useState("");

  useEffect(() => {
    if (user) {
      fetchApplications('employer');
    }
  }, [user]);

  // Filter jobs by current employer
  const myJobs = useMemo(() => {
    return jobs.filter(job => {
      const postedById = typeof job.postedBy === 'object' ? job.postedBy._id : job.postedBy;
      return postedById === user?.id;
    });
  }, [jobs, user]);

  // Filter applications for these jobs
  const myApplications = useMemo(() => {
    const jobIds = myJobs.map(j => j._id || j.id);
    return applications.filter(app => {
      const appJobId = typeof app.jobId === 'object' ? app.jobId._id : app.jobId;
      return jobIds.includes(appJobId);
    });
  }, [myJobs, applications]);

  // Search filter for applications
  const filteredApplications = useMemo(() => {
    return myApplications.filter(app =>
      app.candidateName.toLowerCase().includes(responseSearchTerm.toLowerCase()) ||
      app.email.toLowerCase().includes(responseSearchTerm.toLowerCase()) ||
      (typeof app.jobId === 'object' ? app.jobId.title : '').toLowerCase().includes(responseSearchTerm.toLowerCase())
    );
  }, [myApplications, responseSearchTerm]);

  // Get initials from user name
  const getInitials = (name) => {
    if (!name) return "??";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .slice(0, 2);
  };

  const SidebarItem = ({ id, icon, label, isMobile }) => (
    <button
      onClick={() => setActiveTab(id)}
      className={`flex items-center gap-3 rounded-2xl font-semibold transition-all duration-200 shrink-0 ${isMobile ? "px-4 py-2.5 text-xs" : "w-full px-4 py-3.5"
        } ${activeTab === id
          ? "bg-brand-50 text-brand-600 shadow-sm shadow-brand-100"
          : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
        }`}
    >
      <span className={activeTab === id ? "text-brand-600" : "text-slate-400"}>{icon}</span>
      {label}
    </button>
  );

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      {/* Sidebar */}
      <aside className="hidden lg:flex lg:w-72 bg-white border-r border-slate-100 flex-col sticky top-0 h-screen">
        <div className="px-8 py-10">
          <div className="flex items-center gap-3 text-2xl font-display font-bold text-slate-900 mb-2">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white rotate-3">
              J
            </div>
            <span>Job<span className="text-brand-600">Sprint</span></span>
          </div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-widest pl-1">Employer Console</p>
        </div>

        <nav className="flex-1 px-4 space-y-2">
          <SidebarItem id="overview" icon={<LayoutDashboard size={20} />} label="Overview" />
          <SidebarItem id="jobs" icon={<Briefcase size={20} />} label="My Jobs" />
          <SidebarItem id="responses" icon={<Users size={20} />} label="Responses" />
          <SidebarItem id="settings" icon={<Settings size={20} />} label="Settings" />
        </nav>

        <div className="p-6">
          <div className="bg-slate-900 rounded-3xl p-6 text-white relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-brand-500 rounded-full blur-2xl opacity-20 -translate-y-10 translate-x-10" />
            <p className="text-xs font-bold text-brand-400 uppercase tracking-widest mb-2 relative z-10">Pro Plan</p>
            <h4 className="font-display font-bold text-sm mb-4 relative z-10">Get Unlimited Postings</h4>
            <button className="w-full py-2.5 bg-brand-600 text-white text-xs font-bold rounded-xl hover:bg-brand-700 transition-colors relative z-10">
              Upgrade Now
            </button>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="bg-white border-b border-slate-100 px-4 sm:px-8 py-4 sm:py-5 flex justify-between items-center sticky top-0 z-20 glass">
          <div className="flex items-center gap-3 sm:gap-4">
            <h1 className="text-lg sm:text-xl font-display font-bold text-slate-900 capitalize truncate max-w-[150px] sm:max-w-none">
              {activeTab === 'overview' ? 'Overview' :
                activeTab === 'jobs' ? 'My Jobs' :
                  activeTab === 'responses' ? 'Responses' : 'Settings'}
            </h1>
            <span className="hidden sm:inline-block px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-100">
              Live Data
            </span>
          </div>

          <div className="flex items-center gap-3 sm:gap-6">
            <div className="relative hidden xl:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input
                type="text"
                placeholder="Search candidates..."
                className="pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20 w-64"
              />
            </div>
            <button className="relative p-2 sm:p-2.5 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all">
              <Bell size={18} className="sm:w-5 sm:h-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-brand-600 rounded-full border-2 border-white" />
            </button>
            <div className="h-6 sm:h-8 w-px bg-slate-100 mx-1 sm:mx-2" />
            <div className="flex items-center gap-2 sm:gap-3">
              <div className="text-right hidden md:block">
                <p className="text-sm font-bold text-slate-900 leading-tight">{user?.name || "Guest"}</p>
                <p className="text-[10px] font-bold text-brand-600 uppercase tracking-wider">Employer</p>
              </div>
              <div className="w-8 h-8 sm:w-10 sm:h-10 bg-brand-100 rounded-xl sm:rounded-2xl border-2 border-brand-50 flex items-center justify-center font-bold text-brand-600 text-xs sm:text-sm">
                {getInitials(user?.name)}
              </div>
            </div>
          </div>
        </header>

        {/* Mobile Navigation Tabs */}
        <div className="lg:hidden bg-white border-b border-slate-100 flex overflow-x-auto no-scrollbar sticky top-[65px] sm:top-[73px] z-10 px-4 py-3 gap-2">
          <SidebarItem id="overview" icon={<LayoutDashboard size={18} />} label="Overview" isMobile />
          <SidebarItem id="jobs" icon={<Briefcase size={18} />} label="Jobs" isMobile />
          <SidebarItem id="responses" icon={<Users size={18} />} label="Responses" isMobile />
          <SidebarItem id="settings" icon={<Settings size={18} />} label="Settings" isMobile />
        </div>

        <main className="p-4 sm:p-8 space-y-8 sm:space-y-10">
          {activeTab === 'overview' && (
            <>
              {/* Stats Grid */}
              <div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                {[
                  { label: "Open Jobs", value: myJobs.length, trend: "Active", icon: <Briefcase className="text-brand-600" size={20} />, bg: "bg-brand-50" },
                  { label: "Responses", value: myApplications.length, trend: "Total", icon: <Users className="text-violet-600" size={20} />, bg: "bg-violet-50" },
                  { label: "Shortlisted", value: myApplications.filter(a => a.status === 'Shortlisted').length, trend: "Ready", icon: <UserCheck className="text-emerald-600" size={20} />, bg: "bg-emerald-50" },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-6 sm:p-8 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all group">
                    <div className="flex justify-between items-start mb-4 sm:mb-6">
                      <div className={`p-3 sm:p-4 rounded-2xl ${stat.bg} group-hover:scale-110 transition-transform`}>
                        {stat.icon}
                      </div>
                      <button className="p-2 text-slate-300 hover:text-slate-600 transition-colors">
                        <MoreVertical size={18} />
                      </button>
                    </div>
                    <div>
                      <h3 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-1">{stat.value}</h3>
                      <p className="text-slate-500 font-semibold text-xs sm:text-sm mb-4">{stat.label}</p>
                      <div className="flex items-center gap-2 text-[10px] sm:text-xs font-bold text-emerald-600 bg-emerald-50 w-fit px-2 py-1 rounded-lg">
                        <ArrowUpRight size={14} />
                        {stat.trend}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Recent Jobs Summary */}
              <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden">
                <div className="p-8 border-b border-slate-50 flex justify-between items-center">
                  <h2 className="text-xl font-display font-bold text-slate-900">Recent Postings</h2>
                  <button onClick={() => setActiveTab('jobs')} className="text-sm font-bold text-brand-600 hover:underline">View All</button>
                </div>
                <div className="p-8">
                  {myJobs.length > 0 ? (
                    <div className="space-y-4">
                      {myJobs.slice(0, 3).map(job => (
                        <div key={job._id || job.id} className="flex items-center justify-between p-4 rounded-2xl border border-slate-50 hover:border-brand-100 transition-all">
                          <div className="flex items-center gap-4">
                            <div className="w-10 h-10 bg-slate-50 rounded-xl flex items-center justify-center font-bold text-slate-400">{job.title[0]}</div>
                            <div>
                              <h4 className="font-bold text-slate-900">{job.title}</h4>
                              <p className="text-xs text-slate-500">{job.location} • {job.type}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-sm font-bold text-brand-600">{job.applicants || 0} applicants</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{job.posted}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-center text-slate-500 py-4">No jobs posted yet.</p>
                  )}
                </div>
              </div>
            </>
          )}

          {activeTab === 'jobs' && (
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
              <div className="p-8 border-b border-slate-50 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-slate-900">My Job Listings</h2>
                  <p className="text-slate-500 text-sm font-medium">Manage and track your active job listings</p>
                </div>
                <button
                  onClick={() => navigate('/dashboard/post-job')}
                  className="flex items-center gap-2 px-6 py-3.5 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-100 transition-all active:scale-95"
                >
                  <PlusCircle size={20} />
                  Post New Job
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Job Title</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Location</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Status</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Applicants</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {myJobs.map((job) => (
                      <tr key={job._id || job.id} className="hover:bg-slate-50 group transition-colors">
                        <td className="px-8 py-6">
                          <div className="flex flex-col">
                            <span className="font-bold text-slate-900 group-hover:text-brand-600 transition-colors">{job.title}</span>
                            <span className="text-xs text-slate-400 font-medium">{job.type}</span>
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <div className="flex items-center gap-2 text-slate-600 text-sm font-medium">
                            <MapPin size={14} className="text-slate-300" />
                            {job.location}
                          </div>
                        </td>
                        <td className="px-8 py-6">
                          <span className="px-3 py-1 bg-emerald-50 text-emerald-600 text-[10px] font-bold uppercase tracking-wider rounded-full border border-emerald-100">
                            Active
                          </span>
                        </td>
                        <td className="px-8 py-6">
                          <span className="text-sm font-bold text-slate-900">{job.applicants || 0}</span>
                        </td>
                        <td className="px-8 py-6">
                          <button className="p-2 text-slate-400 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all">
                            <MoreVertical size={20} />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {myJobs.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-8 py-10 text-center text-slate-400 font-medium">No results found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'responses' && (
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
              <div className="p-8 border-b border-slate-50 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div>
                  <h2 className="text-xl font-display font-bold text-slate-900">Application Responses</h2>
                  <p className="text-slate-500 text-sm font-medium">Review and manage candidates who applied to your jobs</p>
                </div>
                <div className="relative w-full md:w-72">
                  <Search className="absolute left-3 top-1/2 -translate-y-1-2 text-slate-400" size={18} />
                  <input
                    type="text"
                    placeholder="Search candidate or job..."
                    className="w-full pl-10 pr-4 py-2.5 bg-slate-50 border border-slate-100 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-brand-500/20"
                    value={responseSearchTerm}
                    onChange={(e) => setResponseSearchTerm(e.target.value)}
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-slate-50/50">
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Candidate</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Applied For</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Experience</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Status</th>
                      <th className="px-8 py-5 text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em]">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                    {filteredApplications.map((app) => {
                      const appJobId = typeof app.jobId === 'object' ? app.jobId._id : app.jobId;
                      const job = jobs.find(j => (j._id || j.id) === appJobId);
                      const appId = app._id || app.id;
                      return (
                        <tr key={appId} className="hover:bg-slate-50 group transition-colors">
                          <td className="px-8 py-6">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 bg-brand-50 rounded-full flex items-center justify-center font-bold text-brand-600">
                                {getInitials(app.candidateName)}
                              </div>
                              <div className="flex flex-col">
                                <span className="font-bold text-slate-900">{app.candidateName}</span>
                                <span className="text-xs text-slate-400 font-medium">{app.email}</span>
                              </div>
                            </div>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex flex-col">
                              <span className="text-sm font-semibold text-slate-600">{job?.title || "Unknown Job"}</span>
                              {app.cvName && (
                                <div className="flex items-center gap-1.5 mt-1 text-brand-600">
                                  <FileText size={12} />
                                  <span className="text-[10px] font-bold uppercase tracking-wider">{app.cvName}</span>
                                </div>
                              )}
                            </div>
                          </td>
                          <td className="px-8 py-6 text-sm font-medium text-slate-500">
                            {app.experience}
                          </td>
                          <td className="px-8 py-6">
                            <span className={`px-3 py-1 text-[10px] font-bold uppercase tracking-wider rounded-full border ${app.status === 'Shortlisted' ? 'bg-emerald-50 text-emerald-600 border-emerald-100' :
                              app.status === 'Rejected' ? 'bg-red-50 text-red-600 border-red-100' :
                                'bg-amber-50 text-amber-600 border-amber-100'
                              }`}>
                              {app.status}
                            </span>
                          </td>
                          <td className="px-8 py-6">
                            <div className="flex gap-2">
                              {app.cvName && (
                                <button
                                  onClick={() => {
                                    const link = document.createElement('a');
                                    if (app.cvData && app.cvData.startsWith('data:')) {
                                      link.href = app.cvData;
                                    } else {
                                      // If it's just raw data or something else, handle it
                                      link.href = `data:application/octet-stream;base64,${app.cvData}`;
                                    }
                                    link.download = app.cvName;
                                    document.body.appendChild(link);
                                    link.click();
                                    document.body.removeChild(link);
                                  }}
                                  className="p-2 bg-brand-50 text-brand-600 rounded-lg hover:bg-brand-100 transition-colors"
                                  title="Download CV"
                                >
                                  <FileText size={16} />
                                </button>
                              )}
                              {app.status === 'Pending' ? (
                                <>
                                  <button
                                    onClick={() => updateApplicationStatus(appId, 'Shortlisted')}
                                    className="p-2 bg-emerald-50 text-emerald-600 rounded-lg hover:bg-emerald-100 transition-colors"
                                    title="Shortlist"
                                  >
                                    <Check size={16} />
                                  </button>
                                  <button
                                    onClick={() => updateApplicationStatus(appId, 'Rejected')}
                                    className="p-2 bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors"
                                    title="Reject"
                                  >
                                    <X size={16} />
                                  </button>
                                </>
                              ) : (
                                <button
                                  onClick={() => updateApplicationStatus(appId, 'Pending')}
                                  className="px-3 py-1.5 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-lg hover:bg-slate-100 transition-colors"
                                >
                                  Reset Status
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                    {filteredApplications.length === 0 && (
                      <tr>
                        <td colSpan="5" className="px-8 py-10 text-center text-slate-400 font-medium">No applications found</td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="bg-white rounded-[2.5rem] border border-slate-100 shadow-sm overflow-hidden animate-fade-in">
              <div className="p-8 border-b border-slate-50">
                <h2 className="text-xl font-display font-bold text-slate-900">Job Management Settings</h2>
                <p className="text-slate-500 text-sm font-medium">Control the status of your active listings or withdraw them permanently</p>
              </div>

              <div className="p-8 space-y-6">
                {myJobs.length > 0 ? (
                  <div className="grid gap-6">
                    {myJobs.map(job => (
                      <div key={job._id || job.id} className="flex flex-col sm:flex-row items-center justify-between p-6 rounded-3xl border border-slate-100 hover:border-brand-100 transition-all gap-6">
                        <div className="flex items-center gap-4">
                          <div className={`w-12 h-12 rounded-2xl flex items-center justify-center font-bold ${job.status === 'Closed' ? 'bg-slate-100 text-slate-400' : 'bg-brand-50 text-brand-600'}`}>
                            {job.title[0]}
                          </div>
                          <div>
                            <h4 className="font-bold text-slate-900">{job.title}</h4>
                            <div className="flex items-center gap-2">
                              <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${job.status === 'Closed' ? 'bg-red-50 text-red-600 border-red-100' : 'bg-emerald-50 text-emerald-600 border-emerald-100'}`}>
                                {job.status || 'Active'}
                              </span>
                              <span className="text-xs text-slate-400">• {job.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <button
                            onClick={() => {
                              const jobId = job._id || job.id;
                              updateJobStatus(jobId, job.status === 'Closed' ? 'Active' : 'Closed');
                            }}
                            className={`flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-xs transition-all ${job.status === 'Closed'
                              ? 'bg-emerald-50 text-emerald-600 hover:bg-emerald-100'
                              : 'bg-amber-50 text-amber-600 hover:bg-amber-100'
                              }`}
                          >
                            <Power size={14} />
                            {job.status === 'Closed' ? 'Open Applications' : 'Close Applications'}
                          </button>
                          <button
                            onClick={() => {
                              const jobId = job._id || job.id;
                              if (window.confirm('Are you sure you want to withdraw this job? This action cannot be undone.')) {
                                deleteJob(jobId);
                              }
                            }}
                            className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-6 py-3 bg-red-50 text-red-600 rounded-xl font-bold text-xs hover:bg-red-100 transition-all"
                          >
                            <Trash2 size={14} />
                            Withdraw Job
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-slate-50 rounded-[2rem] border border-dashed border-slate-200">
                    <p className="text-slate-500 font-medium">No jobs found to manage.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default EmployerDashboard;

