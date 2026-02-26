import { Link } from "react-router-dom";
import { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { Mail, Lock, Chrome, ArrowRight, CheckCircle2 } from "lucide-react";

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const result = await login(email, password, rememberMe);
    if (result.success) {
      // Re-fetch user to get the latest role if needed, though login returns it
      const storedUser = JSON.parse(localStorage.getItem("user") || sessionStorage.getItem("user"));
      if (storedUser?.role === 'employer') {
        navigate("/dashboard");
      } else {
        navigate("/candidate-dashboard");
      }
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="min-h-screen flex bg-white font-sans">
      {/* Left Side - Hero/Info */}
      <div className="hidden lg:flex w-1/2 bg-slate-900 relative items-center justify-center p-12 xl:p-20 overflow-hidden">
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-brand-600 rounded-full blur-[120px] opacity-20 -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-indigo-600 rounded-full blur-[120px] opacity-20 translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10 max-w-lg">
          <Link to="/" className="flex items-center gap-3 text-2xl xl:text-3xl font-display font-bold text-white mb-12 xl:mb-16">
            <div className="w-10 h-10 xl:w-12 xl:h-12 bg-brand-600 rounded-2xl flex items-center justify-center text-white rotate-3">
              J
            </div>
            <span>Job<span className="text-brand-400">Sprint</span></span>
          </Link>

          <h1 className="text-4xl xl:text-5xl font-display font-bold text-white leading-tight mb-8">
            Welcome Back to India's <span className="text-brand-400">Fastest</span> Hiring Hub.
          </h1>

          <p className="text-slate-400 text-base xl:text-lg mb-12 leading-relaxed">
            Sign in to access your personalized dashboard, track applications in real-time, and discover over 10,000+ verified roles.
          </p>

          <div className="space-y-6">
            {[
              "Real-time application tracking",
              "Direct connection with top recruiters",
              "AI-powered job recommendations",
              "Centralized interview management"
            ].map((feature, i) => (
              <div key={i} className="flex items-center gap-4 text-white/90 font-medium">
                <div className="w-6 h-6 rounded-full bg-brand-600/20 flex items-center justify-center shrink-0">
                  <CheckCircle2 size={16} className="text-brand-400" />
                </div>
                <span className="text-sm xl:text-base">{feature}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Side - Form */}
      <div className="flex-1 flex flex-col justify-center px-6 sm:px-12 md:px-24 xl:px-44 py-12">
        <div className="max-w-md w-full mx-auto">
          <div className="mb-12">
            <h2 className="text-3xl font-display font-bold text-slate-900 mb-2">Sign In</h2>
            <p className="text-slate-500 font-medium">Enter your professional credentials to continue.</p>
          </div>

          {error && (
            <div className="mb-8 p-4 bg-red-50 border border-red-100 rounded-2xl text-red-600 text-sm font-semibold animate-shake">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Work Email</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500 transition-all font-medium text-slate-900"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                <Link to="/forgot-password" size="sm" className="text-brand-600 text-xs font-bold hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-brand-600 transition-colors" size={20} />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full pl-12 pr-4 py-4 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-brand-500/20 focus:bg-white focus:border-brand-500 transition-all font-medium text-slate-900"
                  required
                />
              </div>
            </div>

            <div className="flex items-center justify-between ml-1 pb-2">
              <label className="flex items-center gap-3 cursor-pointer group">
                <div className="relative flex items-center justify-center">
                  <input
                    type="checkbox"
                    className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-lg checked:border-brand-600 checked:bg-brand-600 transition-all"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                  />
                  <div className="absolute w-2 h-2 bg-white rounded shadow-sm opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                </div>
                <span className="text-sm text-slate-500 font-bold group-hover:text-slate-800 transition-colors">
                  Remember Me
                </span>
              </label>
            </div>

            <button
              type="submit"
              className="w-full group flex items-center justify-center gap-2 py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-xl hover:shadow-brand-200 transition-all active:scale-95"
            >
              Sign In to Job Sprint
              <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </form>

          <div className="my-10 flex items-center gap-4">
            <div className="flex-1 h-px bg-slate-100" />
            <span className="text-slate-400 text-xs font-bold uppercase tracking-widest text-[10px]">or continue with</span>
            <div className="flex-1 h-px bg-slate-100" />
          </div>

          <button className="w-full flex items-center justify-center gap-3 py-4 bg-white border border-slate-200 rounded-2xl font-bold text-slate-700 hover:bg-slate-50 transition-all active:scale-95 mb-10">
            <Chrome size={20} className="text-brand-600" />
            Google Account
          </button>

          <p className="text-center text-slate-500 font-medium">
            New to Job Sprint?{" "}
            <Link to="/register" className="text-brand-600 font-bold hover:underline">
              Create a Free Account
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
