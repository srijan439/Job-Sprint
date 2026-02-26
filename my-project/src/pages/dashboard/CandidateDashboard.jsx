import { useMemo, useEffect, useState } from "react";
import { useApplications } from "../../context/ApplicationContext";
import { useJobs } from "../../context/JobContext";
import { useAuth } from "../../context/AuthContext";
import {
    Briefcase,
    Clock,
    CheckCircle2,
    XCircle,
    AlertCircle,
    ArrowRight,
    MapPin,
    IndianRupee,
    FileText,
    Search,
    Filter,
    TrendingUp,
    Calendar,
    MousePointer2,
    SearchX
} from "lucide-react";
import { Link } from "react-router-dom";

const CandidateDashboard = () => {
    const { user } = useAuth();
    const { applications, fetchApplications } = useApplications();
    const { jobs } = useJobs();
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("All");

    useEffect(() => {
        if (user) {
            fetchApplications('candidate');
        }
    }, [user]);

    const myApplications = useMemo(() => {
        return applications
            .filter(app => app.email === user?.email)
            .map(app => {
                const appJobId = typeof app.jobId === 'object' ? app.jobId._id : app.jobId;
                return {
                    ...app,
                    job: jobs.find(j => (j._id || j.id) === appJobId)
                };
            })
            .sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    }, [applications, jobs, user]);

    const filteredApplications = useMemo(() => {
        return myApplications.filter(app => {
            const matchesSearch =
                (app.job?.title?.toLowerCase() || "").includes(searchTerm.toLowerCase()) ||
                (app.job?.company?.toLowerCase() || "").includes(searchTerm.toLowerCase());

            const matchesStatus = statusFilter === "All" || app.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [myApplications, searchTerm, statusFilter]);

    const stats = useMemo(() => {
        const total = myApplications.length;
        const shortlisted = myApplications.filter(a => a.status === 'Shortlisted').length;
        const pending = myApplications.filter(a => a.status === 'Pending').length;
        const rejected = myApplications.filter(a => a.status === 'Rejected').length;
        return { total, shortlisted, pending, rejected };
    }, [myApplications]);

    const getStatusStyle = (status) => {
        switch (status) {
            case 'Shortlisted':
                return 'bg-emerald-50 text-emerald-600 border-emerald-100';
            case 'Rejected':
                return 'bg-red-50 text-red-600 border-red-100';
            case 'Pending':
            default:
                return 'bg-amber-50 text-amber-600 border-amber-100';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'Shortlisted':
                return <CheckCircle2 size={16} />;
            case 'Rejected':
                return <XCircle size={16} />;
            case 'Pending':
            default:
                return <Clock size={16} />;
        }
    };

    return (
        <div className="min-h-screen bg-slate-50/50 pt-24 pb-20">
            <div className="max-w-6xl mx-auto px-6">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
                    <div>
                        <div className="flex items-center gap-3 text-brand-600 font-bold text-[10px] sm:text-xs uppercase tracking-widest mb-3">
                            <div className="w-8 h-8 rounded-lg bg-brand-50 flex items-center justify-center">
                                <TrendingUp size={14} />
                            </div>
                            <span>Candidate Dashboard</span>
                        </div>
                        <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4">Track Your Progress</h1>
                        <p className="text-slate-500 font-medium max-w-xl leading-relaxed text-sm sm:text-base">
                            Stay updated on your job applications and move one step closer to your dream career.
                        </p>
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
                    {[
                        { label: "Total Applied", value: stats.total, icon: <Briefcase size={20} />, color: "brand" },
                        { label: "Shortlisted", value: stats.shortlisted, icon: <CheckCircle2 size={20} />, color: "emerald" },
                        { label: "Pending Review", value: stats.pending, icon: <Clock size={20} />, color: "amber" },
                        { label: "Closed/Rejected", value: stats.rejected, icon: <XCircle size={20} />, color: "red" },
                    ].map((stat, i) => (
                        <div key={i} className="bg-white p-6 rounded-[2rem] border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                            <div className={`w-10 h-10 rounded-xl mb-4 flex items-center justify-center bg-${stat.color}-50 text-${stat.color}-600 group-hover:scale-110 transition-transform`}>
                                {stat.icon}
                            </div>
                            <h3 className="text-2xl font-bold text-slate-900 mb-1">{stat.value}</h3>
                            <p className="text-xs font-bold text-slate-400 uppercase tracking-wider">{stat.label}</p>
                        </div>
                    ))}
                </div>

                {/* Filters Bar */}
                <div className="bg-white p-4 rounded-[2rem] border border-slate-100 shadow-sm mb-8 flex flex-col md:flex-row gap-4 items-center">
                    <div className="relative flex-1 w-full">
                        <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                        <input
                            type="text"
                            placeholder="Search by job title or company..."
                            className="w-full pl-11 pr-4 py-3 bg-slate-50 border-none rounded-2xl text-sm focus:ring-2 focus:ring-brand-500/20 font-medium"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto overflow-x-auto no-scrollbar pb-1 md:pb-0">
                        {["All", "Pending", "Shortlisted", "Rejected"].map((status) => (
                            <button
                                key={status}
                                onClick={() => setStatusFilter(status)}
                                className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all whitespace-nowrap ${statusFilter === status
                                        ? "bg-slate-900 text-white shadow-lg active:scale-95"
                                        : "bg-slate-50 text-slate-500 hover:bg-slate-100"
                                    }`}
                            >
                                {status}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Applications List */}
                {filteredApplications.length > 0 ? (
                    <div className="grid gap-6">
                        {filteredApplications.map((app) => (
                            <div
                                key={app._id || app.id}
                                className="group bg-white rounded-[2rem] border border-slate-100 p-6 sm:p-8 shadow-sm hover:shadow-xl hover:shadow-slate-200/50 transition-all duration-300 relative overflow-hidden"
                            >
                                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-full -translate-y-12 translate-x-12 blur-2xl group-hover:bg-brand-500/10 transition-colors" />

                                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 relative z-10">
                                    {/* Job Info */}
                                    <div className="flex flex-col sm:flex-row items-start gap-4 sm:gap-6">
                                        <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors shrink-0">
                                            {app.job?.company?.[0] || "?"}
                                        </div>
                                        <div>
                                            <div className="flex flex-col sm:flex-row sm:items-center gap-x-3 mb-2">
                                                <h3 className="text-xl font-bold text-slate-900 leading-tight group-hover:text-brand-600 transition-colors">{app.job?.title || "Unknown Position"}</h3>
                                                <div className="flex items-center gap-2 mt-1 sm:mt-0">
                                                    <span className="hidden sm:inline text-slate-300">•</span>
                                                    <span className="text-xs font-bold text-slate-400">{app.job?.company || "Unknown Company"}</span>
                                                </div>
                                            </div>
                                            <div className="flex flex-wrap items-center gap-y-3 gap-x-5">
                                                <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                                                    <MapPin size={14} className="text-slate-400" />
                                                    {app.job?.location}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                                                    <IndianRupee size={14} className="text-slate-400" />
                                                    {app.job?.salary}
                                                </div>
                                                <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                                                    <Calendar size={14} className="text-slate-400" />
                                                    Applied {app.appliedDate}
                                                </div>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Status and Action */}
                                    <div className="flex items-center justify-between lg:justify-end gap-6 pt-6 lg:pt-0 border-t lg:border-t-0 border-slate-50 w-full lg:w-auto">
                                        <div className="flex flex-col items-start lg:items-end">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">Application Status</span>
                                            <div className={`flex items-center gap-2 px-4 py-2 rounded-xl border font-bold text-xs sm:text-sm shadow-sm ${getStatusStyle(app.status)}`}>
                                                {getStatusIcon(app.status)}
                                                {app.status}
                                            </div>
                                        </div>

                                        <Link
                                            to={`/jobs`}
                                            className="w-12 h-12 bg-slate-900 text-white rounded-2xl flex items-center justify-center hover:bg-brand-600 transition-all shadow-lg active:scale-95 group-hover:rotate-0 -rotate-3 shrink-0"
                                            title="View Job Details"
                                        >
                                            <ArrowRight size={20} />
                                        </Link>
                                    </div>
                                </div>

                                {/* Footer Bar */}
                                <div className="mt-8 pt-6 border-t border-slate-50 flex flex-wrap items-center justify-between gap-6">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-xl bg-brand-50 flex items-center justify-center text-brand-600">
                                            <FileText size={16} />
                                        </div>
                                        <div className="flex flex-col">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Submitted Resume</span>
                                            <span className="text-sm font-bold text-slate-900">{app.cvName}</span>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-4">
                                        {app.status === 'Pending' && (
                                            <div className="px-4 py-2 bg-amber-50/50 rounded-xl flex items-center gap-2 border border-amber-50/50">
                                                <AlertCircle size={14} className="text-amber-600" />
                                                <span className="text-[11px] font-bold text-amber-700">Currently under review</span>
                                            </div>
                                        )}
                                        {app.status === 'Shortlisted' && (
                                            <div className="px-4 py-2 bg-emerald-50/50 rounded-xl flex items-center gap-2 border border-emerald-50/50 animate-pulse">
                                                <MousePointer2 size={14} className="text-emerald-600" />
                                                <span className="text-[11px] font-bold text-emerald-700">Recommended for Interview</span>
                                            </div>
                                        )}
                                        <div className="text-[10px] font-bold text-slate-300 uppercase tracking-tighter">
                                            ID: {app._id?.slice(-8).toUpperCase() || "NEW-APP"}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="bg-white rounded-[3rem] border border-slate-100 p-12 sm:p-20 text-center shadow-sm">
                        <div className="w-24 h-24 bg-slate-50 rounded-[2.5rem] flex items-center justify-center text-slate-300 mx-auto mb-8 relative">
                            <Briefcase size={40} />
                            <SearchX size={20} className="absolute -bottom-1 -right-1 text-brand-500 bg-white rounded-lg p-0.5 shadow-sm" />
                        </div>
                        <h2 className="text-2xl font-display font-bold text-slate-900 mb-4">
                            {searchTerm || statusFilter !== "All" ? "No matches found" : "Your journey starts here"}
                        </h2>
                        <p className="text-slate-500 font-medium mb-10 max-w-md mx-auto leading-relaxed">
                            {searchTerm || statusFilter !== "All"
                                ? "We couldn't find any applications matching your current filters. Try adjusting your search."
                                : "You haven't applied to any jobs yet. Explore our latest opportunities and start your career journey today."}
                        </p>
                        <Link
                            to="/jobs"
                            className="inline-flex items-center gap-3 px-10 py-4.5 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 transition-all shadow-xl shadow-brand-100 hover:shadow-brand-200 active:scale-95 group"
                        >
                            Find Your First Job
                            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
                        </Link>
                    </div>
                )}
            </div>
        </div>
    );
};

export default CandidateDashboard;
