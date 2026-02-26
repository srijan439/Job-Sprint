import React, { useState, useEffect } from "react";
import { Search, MapPin, Briefcase, Filter, ChevronDown, SlidersHorizontal, LayoutGrid, List } from "lucide-react";
import { useJobs } from "../../context/JobContext";
import JobCard from "../../components/job/JobCard";

const Jobs = () => {
  const { jobs } = useJobs();
  const [searchTerm, setSearchTerm] = useState("");
  const [locationSearch, setLocationSearch] = useState("");
  const [selectedType, setSelectedType] = useState("All");
  const [selectedExperience, setSelectedExperience] = useState([]);
  const [salaryRange, setSalaryRange] = useState("All");
  const [viewMode, setViewMode] = useState("grid"); // "grid" or "list"

  const toggleExperience = (level) => {
    setSelectedExperience(prev =>
      prev.includes(level)
        ? prev.filter(l => l !== level)
        : [...prev, level]
    );
  };

  const clearFilters = () => {
    setSearchTerm("");
    setLocationSearch("");
    setSelectedType("All");
    setSelectedExperience([]);
    setSalaryRange("All");
  };

  const filteredJobs = jobs.filter(job => {
    const matchesSearch = job.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      job.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesLocation = job.location.toLowerCase().includes(locationSearch.toLowerCase());
    const matchesType = selectedType === "All" || job.type === selectedType;

    const matchesSalary = salaryRange === "All" || (() => {
      const salary = job.salary.toLowerCase();
      if (salaryRange === "0-5L") return salary.includes("lpa") && parseFloat(salary) <= 5;
      if (salaryRange === "5-10L") return salary.includes("lpa") && parseFloat(salary) > 5 && parseFloat(salary) <= 10;
      if (salaryRange === "10-20L") return salary.includes("lpa") && parseFloat(salary) > 10 && parseFloat(salary) <= 20;
      if (salaryRange === "20L+") return salary.includes("lpa") && parseFloat(salary) > 20;
      return true;
    })();

    let matchesExperience = selectedExperience.length === 0;
    if (!matchesExperience) {
      matchesExperience = selectedExperience.some(exp => {
        if (exp === "Fresher") return job.experience === "Fresher";
        if (exp === "1-3 Years") return ["1-2 Years", "1-3 Years", "2-4 Years", "2+ Years"].includes(job.experience);
        if (exp === "3-5 Years") return ["3-5 Years", "2-5 Years", "3+ Years", "2-4 Years"].includes(job.experience);
        if (exp === "5+ Years") return ["5+ Years", "5-8 Years", "3+ Years", "2-5 Years"].includes(job.experience);
        return job.experience === exp;
      });
    }

    return matchesSearch && matchesLocation && matchesType && matchesExperience && matchesSalary;
  });

  return (
    <div className="min-h-screen bg-slate-50 pb-20">
      {/* Header & Search */}
      <div className="bg-white border-b pt-8 sm:pt-12 pb-12 sm:pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="max-w-3xl mb-8 sm:mb-12">
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-display font-bold mb-4 tracking-tight">
              Find Your <span className="text-brand-600">Perfect Match.</span>
            </h1>
            <p className="text-slate-500 text-base sm:text-lg font-medium">
              Browse through {jobs.length} verified opportunities from India's most innovative companies.
            </p>
          </div>

          <div className="relative group max-w-5xl">
            <div className="absolute inset-0 bg-brand-600/5 blur-xl group-focus-within:bg-brand-600/10 transition-colors" />
            <div className="relative flex flex-col md:flex-row gap-4 p-3 bg-white border border-slate-100 rounded-[2rem] shadow-xl shadow-brand-50 items-center">
              <div className="flex-1 flex items-center gap-3 px-4 w-full">
                <Search size={20} className="text-brand-600" />
                <input
                  type="text"
                  placeholder="Job title, keywords, or company..."
                  className="w-full py-3 bg-transparent font-medium focus:outline-none placeholder:text-slate-400"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
              <div className="h-10 w-px bg-slate-100 hidden md:block" />
              <div className="flex-1 flex items-center gap-3 px-4 w-full">
                <MapPin size={20} className="text-brand-600" />
                <input
                  type="text"
                  placeholder="Location (e.g. Bangalore, Remote)"
                  className="w-full py-3 bg-transparent font-medium focus:outline-none placeholder:text-slate-400"
                  value={locationSearch}
                  onChange={(e) => setLocationSearch(e.target.value)}
                />
              </div>
              <button className="w-full md:w-auto px-10 py-4 bg-brand-600 text-white font-bold rounded-2xl hover:bg-brand-700 hover:shadow-lg hover:shadow-brand-100 transition-all active:scale-95">
                Search Jobs
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col lg:flex-row gap-10">
          {/* Sidebar Filters */}
          <aside className="w-full lg:w-80 space-y-8">
            <div className="bg-white border border-slate-100 rounded-[2rem] p-8 shadow-sm">
              <div className="flex items-center justify-between mb-8">
                <h3 className="font-display font-bold text-lg">Filters</h3>
                <SlidersHorizontal size={18} className="text-slate-400" />
              </div>

              <div className="space-y-8">
                <div>
                  <h4 className="font-semibold text-slate-800 mb-4 text-sm uppercase tracking-wider">Job Type</h4>
                  <div className="space-y-3">
                    {["All", "Full-time", "Internship", "Part-time", "Contract"].map(type => (
                      <label key={type} className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative flex items-center justify-center">
                          <input
                            type="radio"
                            name="type"
                            className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-lg checked:border-brand-600 checked:bg-brand-600 transition-all"
                            checked={selectedType === type}
                            onChange={() => setSelectedType(type)}
                          />
                          <div className="absolute w-2 h-2 bg-white rounded shadow-sm opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                        </div>
                        <span className={`font-medium transition-colors ${selectedType === type ? 'text-brand-600' : 'text-slate-500 group-hover:text-slate-800'}`}>
                          {type}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-slate-800 mb-4 text-sm uppercase tracking-wider">Salary Range</h4>
                  <div className="space-y-3">
                    {["All", "0-5L", "5-10L", "10-20L", "20L+"].map(range => (
                      <label key={range} className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative flex items-center justify-center">
                          <input
                            type="radio"
                            name="salary"
                            className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-lg checked:border-brand-600 checked:bg-brand-600 transition-all"
                            checked={salaryRange === range}
                            onChange={() => setSalaryRange(range)}
                          />
                          <div className="absolute w-2 h-2 bg-white rounded shadow-sm opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                        </div>
                        <span className={`font-medium transition-colors ${salaryRange === range ? 'text-brand-600' : 'text-slate-500 group-hover:text-slate-800'}`}>
                          {range}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="h-px bg-slate-50" />

                <div>
                  <h4 className="font-semibold text-slate-800 mb-4 text-sm uppercase tracking-wider">Experience Level</h4>
                  <div className="space-y-3">
                    {["Fresher", "1-3 Years", "3-5 Years", "5+ Years"].map(level => (
                      <label key={level} className="flex items-center gap-3 group cursor-pointer">
                        <div className="relative flex items-center justify-center">
                          <input
                            type="checkbox"
                            className="peer appearance-none w-5 h-5 border-2 border-slate-200 rounded-lg checked:border-brand-600 checked:bg-brand-600 transition-all"
                            checked={selectedExperience.includes(level)}
                            onChange={() => toggleExperience(level)}
                          />
                          <div className="absolute w-2 h-2 bg-white rounded shadow-sm opacity-0 peer-checked:opacity-100 pointer-events-none transition-opacity" />
                        </div>
                        <span className={`font-medium transition-colors ${selectedExperience.includes(level) ? 'text-brand-600' : 'text-slate-500 group-hover:text-slate-800'}`}>
                          {level}
                        </span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={clearFilters}
                  className="w-full py-4 text-brand-600 font-bold border border-brand-100 rounded-2xl hover:bg-brand-50 transition-colors"
                >
                  Clear All Filters
                </button>
              </div>
            </div>

            {/* CTA in sidebar */}
            <div className="bg-brand-600 rounded-[2rem] p-8 text-white relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-12 translate-x-12 blur-2xl group-hover:scale-150 transition-transform duration-700" />
              <h4 className="text-xl font-display font-bold mb-4 relative z-10">Get Job Alerts?</h4>
              <p className="text-white/80 text-sm mb-6 relative z-10 leading-relaxed">
                Be the first to hear about new roles matching your preferences.
              </p>
              <button className="w-full py-3 bg-white text-brand-600 font-bold rounded-xl shadow-lg active:scale-95 transition-all relative z-10">
                Notify Me
              </button>
            </div>
          </aside>

          {/* Job List Component */}
          <main className="flex-1">
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-4">
                <p className="text-slate-500 font-medium">
                  Showing <span className="text-slate-900 font-bold">{filteredJobs.length}</span> results
                </p>
                {selectedType !== "All" && (
                  <span className="px-3 py-1 bg-brand-50 text-brand-600 text-xs font-bold rounded-full border border-brand-100">
                    {selectedType}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-2 p-1 bg-white border border-slate-100 rounded-xl">
                <button
                  onClick={() => setViewMode("grid")}
                  className={`p-2 rounded-lg transition-all ${viewMode === "grid" ? "bg-slate-50 text-brand-600 shadow-sm" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"}`}
                >
                  <LayoutGrid size={18} />
                </button>
                <button
                  onClick={() => setViewMode("list")}
                  className={`p-2 rounded-lg transition-all ${viewMode === "list" ? "bg-slate-50 text-brand-600 shadow-sm" : "text-slate-400 hover:text-slate-600 hover:bg-slate-50"}`}
                >
                  <List size={18} />
                </button>
              </div>
            </div>

            <div className={viewMode === "grid" ? "grid sm:grid-cols-1 md:grid-cols-2 gap-6" : "flex flex-col gap-4"}>
              {filteredJobs.length > 0 ? (
                filteredJobs.map((job) => (
                  <JobCard key={job._id || job.id} job={job} view={viewMode} />
                ))
              ) : (
                <div className="col-span-full py-20 text-center bg-white border border-dashed border-slate-200 rounded-[2rem]">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-300">
                    <Search size={40} />
                  </div>
                  <h3 className="text-xl font-display font-bold text-slate-800 mb-2">No jobs found</h3>
                  <p className="text-slate-500">Try adjusting your search terms or filters.</p>
                </div>
              )}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default Jobs;

