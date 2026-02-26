import React from "react";
import { useAuth } from "../../context/AuthContext";
import {
    User,
    Mail,
    Shield,
    Bell,
    Lock,
    UserCircle,
    Calendar,
    Briefcase,
    ChevronRight,
    CircleUser
} from "lucide-react";

const Settings = () => {
    const { user } = useAuth();

    if (!user) return null;

    return (
        <div className="min-h-screen bg-slate-50/50 pt-24 pb-20">
            <div className="max-w-4xl mx-auto px-6">
                {/* Header */}
                <div className="mb-10">
                    <h1 className="text-3xl font-display font-bold text-slate-900 mb-2">Account Settings</h1>
                    <p className="text-slate-500 font-medium">Manage your professional profile and account preferences.</p>
                </div>

                <div className="grid gap-8">
                    {/* Profile Section */}
                    <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm overflow-hidden relative">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-brand-50 rounded-full blur-3xl -translate-y-16 translate-x-16" />

                        <div className="flex flex-col md:flex-row items-center gap-8 relative z-10">
                            <div className="w-24 h-24 bg-brand-100 rounded-[2rem] flex items-center justify-center text-brand-600 font-bold text-3xl shadow-inner uppercase">
                                {user.name?.[0] || "?"}
                            </div>
                            <div className="flex-1 text-center md:text-left">
                                <h3 className="text-2xl font-bold text-slate-900 mb-1">{user.name}</h3>
                                <div className="flex flex-wrap justify-center md:justify-start items-center gap-3 text-slate-400 font-bold uppercase tracking-widest text-[10px]">
                                    <span className={`px-2 py-0.5 rounded-md ${user.role === 'employer' ? 'bg-slate-100 text-slate-600' : 'bg-brand-50 text-brand-600'}`}>
                                        {user.role}
                                    </span>
                                    <span>•</span>
                                    <span className="flex items-center gap-1">
                                        <Calendar size={12} />
                                        Joined Feb 2026
                                    </span>
                                </div>
                            </div>
                            <button className="px-6 py-3 bg-slate-900 text-white font-bold rounded-2xl hover:bg-brand-600 transition-all active:scale-95 shadow-lg">
                                Edit Profile
                            </button>
                        </div>

                        <div className="grid md:grid-cols-2 gap-6 mt-12 pt-8 border-t border-slate-50">
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                                    <Mail size={18} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Email Address</span>
                                    <span className="text-sm font-bold text-slate-900">{user.email}</span>
                                </div>
                            </div>
                            <div className="flex items-center gap-4 p-4 bg-slate-50 rounded-2xl border border-slate-100/50">
                                <div className="w-10 h-10 bg-white rounded-xl flex items-center justify-center text-slate-400 shadow-sm">
                                    <Briefcase size={18} />
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Occupation</span>
                                    <span className="text-sm font-bold text-slate-900">{user.role === 'candidate' ? 'Job Seeker' : 'Hiring Manager'}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Preferences & Security */}
                    <div className="grid md:grid-cols-2 gap-8">
                        {/* Account Security */}
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
                                    <Shield size={20} />
                                </div>
                                <h4 className="font-bold text-slate-900">Security</h4>
                            </div>
                            <div className="space-y-4">
                                <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all group">
                                    <div className="flex items-center gap-3">
                                        <Lock size={16} className="text-slate-400" />
                                        <span className="text-sm font-bold text-slate-700">Change Password</span>
                                    </div>
                                    <ChevronRight size={16} className="text-slate-300 group-hover:translate-x-1 transition-transform" />
                                </button>
                                <button className="w-full flex items-center justify-between p-4 rounded-2xl bg-slate-50 hover:bg-slate-100 transition-all group">
                                    <div className="flex items-center gap-3">
                                        <Shield size={16} className="text-slate-400" />
                                        <span className="text-sm font-bold text-slate-700">Two-Factor Auth</span>
                                    </div>
                                    <span className="text-[10px] font-black uppercase text-amber-600 bg-amber-100 px-2 py-0.5 rounded-md">Off</span>
                                </button>
                            </div>
                        </div>

                        {/* Notifications */}
                        <div className="bg-white rounded-[2.5rem] border border-slate-100 p-8 shadow-sm">
                            <div className="flex items-center gap-3 mb-8">
                                <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center">
                                    <Bell size={20} />
                                </div>
                                <h4 className="font-bold text-slate-900">Notifications</h4>
                            </div>
                            <div className="space-y-4">
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50">
                                    <span className="text-sm font-bold text-slate-700">Email Alerts</span>
                                    <div className="w-10 h-5 bg-brand-600 rounded-full relative">
                                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                                    </div>
                                </div>
                                <div className="flex items-center justify-between p-4 rounded-2xl bg-slate-50">
                                    <span className="text-sm font-bold text-slate-700">Application Updates</span>
                                    <div className="w-10 h-5 bg-brand-600 rounded-full relative">
                                        <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Danger Zone */}
                    <div className="bg-red-50/50 rounded-[2.5rem] border border-red-100 p-8 mt-4 flex flex-col md:flex-row items-center justify-between gap-6">
                        <div>
                            <h4 className="font-bold text-red-900 mb-1">Danger Zone</h4>
                            <p className="text-sm text-red-700/70 font-medium">Permanently delete your account and all associated data.</p>
                        </div>
                        <button className="px-6 py-3 bg-white border border-red-200 text-red-600 font-bold rounded-2xl hover:bg-red-600 hover:text-white hover:border-red-600 transition-all active:scale-95 shadow-sm">
                            Delete Account
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
