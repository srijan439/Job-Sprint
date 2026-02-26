import { useNavigate, Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { User, Mail, Lock, Chrome, ArrowRight, CheckCircle2, Briefcase, GraduationCap } from "lucide-react";

const Register = () => {
  const navigate = useNavigate();
  const { register } = useAuth();

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "candidate",
  });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    if (formData.password !== formData.confirmPassword) {
      return setError("Passwords do not match");
    }

    const result = await register({
      email: formData.email,
      password: formData.password,
      name: formData.fullName,
      role: formData.role,
    });

    if (result.success) {
      navigate("/login");
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Side - Hero/Info */}
      <div className="hidden lg:flex lg:w-1/3 bg-slate-900 relative items-center justify-center p-12 overflow-hidden sticky top-0 h-screen">
        <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-brand-600 rounded-full blur-[100px] opacity-20 -translate-y-1/2 translate-x-1/2" />

        <div className="relative z-10 w-full">
          <Link to="/" className="flex items-center gap-3 text-2xl font-display font-bold text-white mb-20 pl-4">
            <div className="w-10 h-10 bg-brand-600 rounded-xl flex items-center justify-center text-white rotate-3">
              J
            </div>
            <span>Job<span className="text-brand-400">Sprint</span></span>
          </Link>

          <div className="space-y-12">
            <div>
              <h3 className="text-2xl font-display font-bold text-white mb-4 pl-4">Start Your Journey</h3>
              <p className="text-slate-400 font-medium pl-4">Join 50,000+ professionals building their future today.</p>
            </div>

            <div className="space-y-6">
              {[
                "Instant Job Matches",
                "Personalized Dashboard",
                "Direct Recruiter Chat",
                "Advanced Career Tools"
              ].map((feature, i) => (
                <div key={i} className="flex items-center gap-3 text-white/80 font-medium pl-4">
                  <CheckCircle2 size={18} className="text-brand-400" />
                  <span className="text-sm">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col justify-center py-12 sm:py-20 px-6 sm:px-12 md:px-24 xl:px-44">
        <div className="max-w-2xl w-full mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-slate-900 mb-2 tracking-tight">Create Your Account</h2>
            <p className="text-slate-500 font-medium text-base sm:text-lg">Join India's most innovative career network.</p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-semibold animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Account Role</label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`cursor-pointer flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${formData.role === 'candidate' ? 'border-brand-600 bg-brand-50' : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200'}`}>
                    <input type="radio" name="role" value="candidate" checked={formData.role === 'candidate'} onChange={handleChange} className="hidden" />
                    <GraduationCap size={24} className={formData.role === 'candidate' ? 'text-brand-600' : 'text-slate-400'} />
                    <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider ${formData.role === 'candidate' ? 'text-brand-600' : 'text-slate-500'}`}>Candidate</span>
                  </label>
                  <label className={`cursor-pointer flex flex-col items-center gap-3 p-4 rounded-2xl border-2 transition-all ${formData.role === 'employer' ? 'border-brand-600 bg-brand-50' : 'border-slate-100 bg-slate-50 hover:bg-white hover:border-slate-200'}`}>
                    <input type="radio" name="role" value="employer" checked={formData.role === 'employer'} onChange={handleChange} className="hidden" />
                    <Briefcase size={24} className={formData.role === 'employer' ? 'text-brand-600' : 'text-slate-400'} />
                    <span className={`text-[10px] sm:text-xs font-bold uppercase tracking-wider ${formData.role === 'employer' ? 'text-brand-600' : 'text-slate-500'}`}>Employer</span>
                  </label>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <div className="relative group">
                  <User className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                  <input
                    type="text"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="John Doe"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500 transition-all font-medium text-slate-900"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500 transition-all font-medium text-slate-900"
                  required
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                  <input
                    type="password"
                    name="password"
                    value={formData.password}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500 transition-all font-medium text-slate-900"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Confirm Password</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                  <input
                    type="password"
                    name="confirmPassword"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    placeholder="••••••••"
                    className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500 transition-all font-medium text-slate-900"
                    required
                  />
                </div>
              </div>
            </div>

            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <label className="flex items-start gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center mt-0.5">
                  <input type="checkbox" className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-lg checked:border-brand-600 checked:bg-brand-600 transition-all" required />
                  <div className="absolute w-2 h-2 bg-white rounded shadow-sm opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                </div>
                <span className="text-xs sm:text-sm text-slate-500 font-medium group-hover:text-slate-800 transition-colors leading-relaxed">
                  I agree to the <span className="text-brand-600 font-bold hover:underline">Terms & Conditions</span> and <span className="text-brand-600 font-bold hover:underline">Privacy Policy</span>. I also consent to receiving job alerts via email.
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full group flex items-center justify-center gap-2 py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-200 transition-all active:scale-95"
            >
              Create My Account
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="my-10 flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest">or sign up with</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          <button className="w-full flex items-center justify-center gap-3 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95 mb-10">
            <Chrome size={20} className="text-brand-600" />
            Google Workspace
          </button>

          <p className="text-center text-slate-500 font-medium pb-10">
            Already have an account?{" "}
            <Link to="/login" className="text-brand-600 font-bold hover:underline">
              Sign In to Job Sprint
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
