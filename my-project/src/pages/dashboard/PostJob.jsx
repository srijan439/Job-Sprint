import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useJobs } from "../../context/JobContext";
import {
    Briefcase,
    MapPin,
    Clock,
    DollarSign,
    AlignLeft,
    CheckCircle2,
    ArrowLeft,
    Sparkles,
    Info
} from "lucide-react";

const PostJob = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { addJob } = useJobs();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [formData, setFormData] = useState({
        title: "",
        location: "",
        type: "Full-time",
        experience: "Fresher",
        salary: "",
        skills: "",
        description: "",
        company: user?.name || "My Company"
    });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const skillsArray = formData.skills ? formData.skills.split(",").map(s => s.trim()).filter(s => s !== "") : [];

        const result = await addJob({
            ...formData,
            skills: skillsArray
        });

        if (result.success) {
            setIsSubmitted(true);
        }
    };

    if (isSubmitted) {
        return (
            <div className="min-h-screen bg-slate-50 flex items-center justify-center p-6 font-sans">
                <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 text-center shadow-xl border border-slate-100 animate-fade-up">
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-3 transition-transform hover:rotate-0">
                        <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Job Posted Successfully!</h2>
                    <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                        Your job listing for <span className="text-slate-900 font-bold">"{formData.title}"</span> is now live and visible to candidates.
                    </p>
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-lg active:scale-95"
                    >
                        Back to Dashboard
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 font-sans pb-20">
            {/* Header */}
            <div className="bg-white border-b border-slate-100 sticky top-0 z-20">
                <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
                    <button
                        onClick={() => navigate("/dashboard")}
                        className="flex items-center gap-2 text-slate-500 hover:text-slate-900 font-bold transition-colors group text-sm"
                    >
                        <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" />
                        Back to Dashboard
                    </button>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-brand-600 rounded-lg flex items-center justify-center text-white text-xs font-bold rotate-3">J</div>
                        <span className="font-display font-bold text-slate-900 text-sm">Post New Vacancy</span>
                    </div>
                </div>
            </div>

            <main className="max-w-3xl mx-auto px-6 pt-12">
                <div className="mb-6 sm:mb-10 text-center">
                    <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 bg-brand-50 text-brand-600 rounded-full text-[9px] sm:text-[10px] font-bold uppercase tracking-widest mb-4">
                        <Sparkles size={12} />
                        Talent Acquisition
                    </div>
                    <h1 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-4 tracking-tight">Create Job Listing</h1>
                    <p className="text-slate-500 font-medium max-w-lg mx-auto text-sm sm:text-base">Fill in the details below to attract the best candidates for your team.</p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-8">
                    {/* Job Info Section */}
                    <div className="bg-white rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 border border-slate-100 shadow-sm space-y-6 sm:space-y-8">
                        <div className="flex items-center gap-3 pb-2 border-b border-slate-50">
                            <div className="p-2 bg-slate-50 rounded-xl text-slate-400">
                                <Info size={18} />
                            </div>
                            <h3 className="text-base sm:text-lg font-display font-bold text-slate-900">Basic Information</h3>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Job Title</label>
                                <div className="relative group">
                                    <Briefcase className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                                    <input
                                        required
                                        name="title"
                                        value={formData.title}
                                        onChange={handleChange}
                                        placeholder="e.g. Senior Product Designer"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Location</label>
                                <div className="relative group">
                                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                                    <input
                                        required
                                        name="location"
                                        value={formData.location}
                                        onChange={handleChange}
                                        placeholder="e.g. Bangalore, Remote"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Employment Type</label>
                                <div className="relative group">
                                    <Clock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                                    <select
                                        name="type"
                                        value={formData.type}
                                        onChange={handleChange}
                                        className="w-full pl-12 pr-4 py-3.5 sm:py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all appearance-none cursor-pointer text-sm sm:text-base"
                                    >
                                        <option>Full-time</option>
                                        <option>Part-time</option>
                                        <option>Contract</option>
                                        <option>Internship</option>
                                    </select>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Details Section */}
                    <div className="bg-white rounded-3xl sm:rounded-[2.5rem] p-6 sm:p-10 border border-slate-100 shadow-sm space-y-6 sm:space-y-8">
                        <div className="flex items-center gap-3 pb-2 border-b border-slate-50">
                            <div className="p-2 bg-slate-50 rounded-xl text-slate-400">
                                <DollarSign size={18} />
                            </div>
                            <h3 className="text-base sm:text-lg font-display font-bold text-slate-900">Salary & Requirements</h3>
                        </div>

                        <div className="grid md:grid-cols-2 gap-8">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Salary Range</label>
                                <div className="relative group">
                                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                                    <input
                                        required
                                        name="salary"
                                        value={formData.salary}
                                        onChange={handleChange}
                                        placeholder="e.g. ₹10L - ₹15L"
                                        className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all"
                                    />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Experience Level</label>
                                <select
                                    name="experience"
                                    value={formData.experience}
                                    onChange={handleChange}
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all cursor-pointer"
                                >
                                    <option>Fresher</option>
                                    <option>1-3 Years</option>
                                    <option>3-5 Years</option>
                                    <option>5+ Years</option>
                                </select>
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-slate-700 ml-1">Required Skills (Comma separated)</label>
                                <input
                                    name="skills"
                                    value={formData.skills}
                                    onChange={handleChange}
                                    placeholder="e.g. React, UI Design, Node.js"
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all"
                                />
                            </div>

                            <div className="space-y-2 md:col-span-2">
                                <label className="text-sm font-bold text-slate-700 ml-1 flex items-center gap-2">
                                    <AlignLeft size={16} />
                                    Job Description
                                </label>
                                <textarea
                                    required
                                    name="description"
                                    value={formData.description}
                                    onChange={handleChange}
                                    rows={6}
                                    placeholder="Describe the role and responsibilities..."
                                    className="w-full px-5 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-medium focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all resize-none"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                        <button
                            type="button"
                            onClick={() => navigate("/dashboard")}
                            className="w-full sm:w-auto px-8 py-3.5 sm:py-4 text-slate-500 font-bold hover:text-slate-900 transition-colors text-sm sm:text-base"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex-1 py-3.5 sm:py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl hover:shadow-slate-200 active:scale-95 text-sm sm:text-base"
                        >
                            Publish Job Listing
                        </button>
                    </div>
                </form>
            </main>
        </div>
    );
};

export default PostJob;
