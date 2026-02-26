import { useState } from "react";
import {
    X,
    Upload,
    FileText,
    CheckCircle2,
    AlertCircle,
    Clock,
    Briefcase,
    User,
    Mail
} from "lucide-react";
import { useAuth } from "../../context/AuthContext";
import { useApplications } from "../../context/ApplicationContext";

const ApplyModal = ({ job, onClose }) => {
    const { user } = useAuth();
    const { applyForJob } = useApplications();
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [file, setFile] = useState(null);
    const [formData, setFormData] = useState({
        candidateName: user?.name || "",
        email: user?.email || "",
        experience: "1-3 Years",
        message: ""
    });

    const handleFileChange = (e) => {
        const selectedFile = e.target.files[0];
        if (selectedFile) {
            // Validation
            const allowedTypes = ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'];
            const maxSize = 5 * 1024 * 1024;

            if (!allowedTypes.includes(selectedFile.type)) {
                alert("Only PDF, DOC, and DOCX files are allowed");
                return;
            }

            if (selectedFile.size > maxSize) {
                alert("File size must be less than 5MB");
                return;
            }

            setFile(selectedFile);
        }
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!file) {
            alert("Please upload a valid CV first (PDF, DOC, or DOCX, max 5MB)");
            return;
        }

        const reader = new FileReader();
        reader.onload = async (event) => {
            const applicationData = {
                ...formData,
                jobId: job._id || job.id,
                cvName: file.name,
                cvData: event.target.result // Actual file content as Data URL
            };

            const result = await applyForJob(applicationData);
            if (result.success) {
                setIsSubmitted(true);
            } else {
                alert(result.message || "Failed to submit application");
            }
        };
        reader.readAsDataURL(file);
    };

    if (isSubmitted) {
        return (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-6 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-300">
                <div className="max-w-md w-full bg-white rounded-[2.5rem] p-10 text-center shadow-2xl animate-in zoom-in-95 duration-300">
                    <div className="w-20 h-20 bg-emerald-50 text-emerald-600 rounded-3xl flex items-center justify-center mx-auto mb-8 rotate-3">
                        <CheckCircle2 size={40} />
                    </div>
                    <h2 className="text-3xl font-display font-bold text-slate-900 mb-4">Application Sent!</h2>
                    <p className="text-slate-500 font-medium mb-10 leading-relaxed">
                        Your application for <span className="text-slate-900 font-bold">{job.title}</span> at {job.company} has been submitted successfully.
                    </p>
                    <button
                        onClick={onClose}
                        className="w-full py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all active:scale-95"
                    >
                        Great, thanks!
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-md animate-in fade-in duration-300">
            <div className="max-w-2xl w-full bg-white rounded-[2rem] sm:rounded-[2.5rem] shadow-2xl relative overflow-hidden animate-in slide-in-from-bottom-8 duration-500 max-h-[95vh] flex flex-col">
                {/* Close Button */}
                <button
                    onClick={onClose}
                    className="absolute top-6 right-6 p-2 text-slate-400 hover:text-slate-900 hover:bg-slate-50 rounded-xl transition-all z-10"
                >
                    <X size={24} />
                </button>

                <div className="flex flex-col md:flex-row flex-1 min-h-0">
                    {/* Left Sidebar Info */}
                    <div className="md:w-72 bg-slate-50 p-10 border-r border-slate-100 hidden md:block overflow-y-auto">
                        <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-8 rotate-3">
                            {job.company[0]}
                        </div>
                        <h3 className="text-xl font-display font-bold text-slate-900 mb-2">{job.title}</h3>
                        <p className="text-slate-500 font-medium text-sm mb-8">{job.company}</p>

                        <div className="space-y-6">
                            <div className="flex items-center gap-3 text-slate-600">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Briefcase size={16} className="text-brand-600" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider">{job.type}</span>
                            </div>
                            <div className="flex items-center gap-3 text-slate-600">
                                <div className="p-2 bg-white rounded-lg shadow-sm">
                                    <Clock size={16} className="text-brand-600" />
                                </div>
                                <span className="text-xs font-bold uppercase tracking-wider">{job.posted}</span>
                            </div>
                        </div>

                        <div className="mt-12 p-5 bg-brand-50 rounded-2xl border border-brand-100 flex items-start gap-3">
                            <AlertCircle size={18} className="text-brand-600 mt-0.5" />
                            <p className="text-[11px] font-bold text-brand-700 leading-relaxed uppercase tracking-wider">
                                Ensure your CV is up to date for better visibility.
                            </p>
                        </div>
                    </div>

                    {/* Form Side */}
                    <div className="flex-1 flex flex-col min-h-0">
                        <div className="flex-1 p-6 sm:p-8 md:p-12 overflow-y-auto">
                            <h2 className="text-2xl sm:text-3xl font-display font-bold text-slate-900 mb-2 leading-tight">Apply for this role</h2>
                            <p className="text-slate-500 font-medium mb-6 sm:mb-10 text-sm sm:text-base">Complete the form below to submit your application.</p>

                            <form id="applyForm" onSubmit={handleSubmit} className="space-y-6">
                                <div className="grid sm:grid-cols-2 gap-6">
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Full Name</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" size={18} />
                                            <input
                                                required
                                                name="candidateName"
                                                value={formData.candidateName}
                                                onChange={(e) => setFormData({ ...formData, candidateName: e.target.value })}
                                                placeholder="Your name"
                                                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-semibold focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all"
                                            />
                                        </div>
                                    </div>
                                    <div className="space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Email Address</label>
                                        <div className="relative group">
                                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-300 group-focus-within:text-brand-600 transition-colors" size={18} />
                                            <input
                                                required
                                                type="email"
                                                name="email"
                                                value={formData.email}
                                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                                placeholder="name@example.com"
                                                className="w-full pl-11 pr-4 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-semibold focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all"
                                            />
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Experience Level</label>
                                    <select
                                        value={formData.experience}
                                        onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                                        className="w-full px-5 py-3.5 bg-slate-50 border border-slate-100 rounded-2xl text-slate-900 font-bold focus:outline-none focus:ring-4 focus:ring-brand-500/10 focus:bg-white focus:border-brand-500 transition-all cursor-pointer appearance-none"
                                    >
                                        <option>Fresher</option>
                                        <option>1-3 Years</option>
                                        <option>3-5 Years</option>
                                        <option>5+ Years</option>
                                    </select>
                                </div>

                                {/* CV Upload */}
                                <div className="space-y-2">
                                    <label className="text-xs font-bold text-slate-500 uppercase tracking-widest ml-1">Upload Resume (CV)</label>
                                    <div className={`relative border-2 border-dashed rounded-[2rem] p-8 transition-all group ${file ? 'border-emerald-200 bg-emerald-50/50' : 'border-slate-100 hover:border-brand-200 hover:bg-brand-50/30'}`}>
                                        <input
                                            type="file"
                                            onChange={handleFileChange}
                                            accept=".pdf,.doc,.docx"
                                            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                        />
                                        <div className="text-center">
                                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 transition-all ${file ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-50 text-slate-400 group-hover:bg-brand-100 group-hover:text-brand-600'}`}>
                                                {file ? <FileText size={24} /> : <Upload size={24} />}
                                            </div>
                                            {file ? (
                                                <div className="animate-fade-in">
                                                    <p className="text-slate-900 font-bold mb-1 truncate max-w-[200px] mx-auto">{file.name}</p>
                                                    <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider">Ready to upload</p>
                                                </div>
                                            ) : (
                                                <>
                                                    <p className="text-slate-900 font-bold mb-1">Click to upload or drag & drop</p>
                                                    <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">PDF, DOC, DOCX (Max. 5MB)</p>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </form>
                        </div>

                        {/* Sticky Footer */}
                        <div className="p-6 sm:px-12 sm:pb-12 bg-white border-t border-slate-50 flex gap-4">
                            <button
                                type="button"
                                onClick={onClose}
                                className="flex-1 py-4 text-slate-500 font-bold hover:text-slate-900 transition-colors"
                            >
                                Discard
                            </button>
                            <button
                                type="submit"
                                form="applyForm"
                                className="flex-[2] py-4 bg-slate-900 text-white font-bold rounded-2xl hover:bg-slate-800 transition-all shadow-xl shadow-slate-200 active:scale-95"
                            >
                                Submit Application
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ApplyModal;
