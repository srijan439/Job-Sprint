import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { MapPin, Briefcase, Clock, IndianRupee, ArrowUpRight, CheckCircle, Lock } from "lucide-react";
import ApplyModal from "./ApplyModal";
import { useAuth } from "../../context/AuthContext";
import { useApplications } from "../../context/ApplicationContext";
import { formatDate } from "../../utils/dateFormatter";

function JobCard({ job, view = "grid" }) {
  const { user } = useAuth();
  const navigate = useNavigate();
  const { hasApplied } = useApplications();
  const [showModal, setShowModal] = useState(false);

  const jobId = job._id || job.id;
  const applied = hasApplied(jobId, user?.email);
  const isEmployer = user?.role === 'employer';

  const handleApply = () => {
    if (!user) {
      navigate("/login");
      return;
    }
    if (isEmployer || applied || job.status === 'Closed') return;
    setShowModal(true);
  };

  if (view === "list") {
    return (
      <>
        <div className="group p-6 rounded-3xl bg-white border border-slate-100 hover:border-brand-200 hover:shadow-xl hover:shadow-brand-50 transition-all duration-300">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 bg-slate-50 rounded-2xl flex items-center justify-center text-2xl font-bold text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors shrink-0">
                {job.company?.[0] || "?"}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                    {job.title}
                  </h3>
                  <span className="text-sm font-bold text-slate-400">• {job.company}</span>
                </div>
                <div className="flex flex-wrap items-center gap-y-2 gap-x-4">
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <MapPin size={14} className="text-slate-400" />
                    {job.location}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <Briefcase size={14} className="text-slate-400" />
                    {job.type}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <IndianRupee size={14} className="text-slate-400" />
                    {job.salary}
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-500 text-sm font-medium">
                    <Clock size={14} className="text-slate-400" />
                    {formatDate(job.postedDate || job.posted)}
                  </div>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-4 pt-4 md:pt-0 border-t md:border-t-0 border-slate-50">
              <button
                onClick={handleApply}
                disabled={applied || job.status === 'Closed' || isEmployer}
                title={isEmployer ? "Employers cannot apply for jobs" : ""}
                className={`px-8 py-3 font-bold rounded-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 min-w-[140px] ${applied
                  ? "bg-emerald-50 text-emerald-600 cursor-default"
                  : job.status === 'Closed'
                    ? "bg-slate-100 text-slate-400 cursor-not-allowed"
                    : isEmployer
                      ? "bg-slate-100 text-slate-400 cursor-not-allowed opacity-60"
                      : "bg-brand-600 text-white shadow-lg shadow-brand-100 hover:bg-brand-700 active:scale-95"
                  }`}
              >
                {applied ? (
                  <>
                    <CheckCircle size={18} />
                    Applied
                  </>
                ) : job.status === 'Closed' ? (
                  "Closed"
                ) : isEmployer ? (
                  <>
                    <Lock size={16} />
                    Candidate Only
                  </>
                ) : (
                  "Apply Now"
                )}
              </button>
              <button className="p-3 text-slate-300 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all">
                <ArrowUpRight size={22} />
              </button>
            </div>
          </div>
        </div>

        {showModal && (
          <ApplyModal job={job} onClose={() => setShowModal(false)} />
        )}
      </>
    );
  }

  return (
    <>
      <div className="group p-6 rounded-3xl bg-white border border-slate-100 hover:border-brand-200 hover:shadow-2xl hover:shadow-brand-50 hover:-translate-y-1 transition-all duration-300">
        <div className="flex justify-between items-start mb-6">
          <div className="flex gap-4">
            <div className="w-12 h-12 bg-slate-50 rounded-2xl flex items-center justify-center text-xl font-bold text-slate-400 group-hover:bg-brand-50 group-hover:text-brand-600 transition-colors">
              {job.company[0]}
            </div>
            <div>
              <h3 className="text-lg font-display font-bold group-hover:text-brand-600 transition-colors line-clamp-1">
                {job.title}
              </h3>
              <p className="text-slate-500 font-medium text-sm">{job.company}</p>
            </div>
          </div>
          <button className="p-2 text-slate-300 hover:text-brand-600 hover:bg-brand-50 rounded-xl transition-all">
            <ArrowUpRight size={20} />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <MapPin size={16} className="text-slate-300" />
            {job.location}
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Briefcase size={16} className="text-slate-300" />
            {job.type}
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <IndianRupee size={16} className="text-slate-300" />
            {job.salary}
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <Clock size={16} className="text-slate-300" />
            {formatDate(job.postedDate || job.posted)}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-6">
          {job.skills?.slice(0, 3).map((skill, i) => (
            <span key={i} className="px-3 py-1 bg-slate-50 text-slate-600 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-slate-100">
              {skill}
            </span>
          ))}
          {job.skills?.length > 3 && (
            <span className="px-3 py-1 bg-slate-50 text-slate-400 text-[10px] font-bold uppercase tracking-wider rounded-lg border border-slate-100">
              +{job.skills.length - 3}
            </span>
          )}
        </div>

        <button
          onClick={handleApply}
          disabled={applied || job.status === 'Closed' || isEmployer}
          title={isEmployer ? "Employers cannot apply for jobs" : ""}
          className={`w-full py-3 font-bold rounded-2xl transition-all active:scale-[0.98] flex items-center justify-center gap-2 ${applied
            ? "bg-emerald-50 text-emerald-600 cursor-default"
            : job.status === 'Closed'
              ? "bg-slate-100 text-slate-400 cursor-not-allowed"
              : isEmployer
                ? "bg-slate-100 text-slate-400 cursor-not-allowed opacity-60"
                : "bg-brand-50 text-brand-700 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-lg group-hover:shadow-brand-200"
            }`}
        >
          {applied ? (
            <>
              <CheckCircle size={18} />
              Applied
            </>
          ) : job.status === 'Closed' ? (
            "Applications Closed"
          ) : isEmployer ? (
            <>
              <Lock size={16} />
              Candidate Only
            </>
          ) : (
            "Quick Apply"
          )}
        </button>
      </div>

      {showModal && (
        <ApplyModal job={job} onClose={() => setShowModal(false)} />
      )}
    </>
  );
}

export default JobCard;

