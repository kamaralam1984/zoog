"use client";

import { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { Briefcase, Search, MapPin, Clock, DollarSign, Building2, Loader2, Shield, ExternalLink } from "lucide-react";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import api from "@/lib/api";

const JOB_TYPES = ["All", "Full-time", "Part-time", "Remote", "Internship", "Contract"];
const DOMAINS = ["All", "Engineering", "Design", "Product", "Marketing", "Finance", "Operations", "Business"];

const TYPE_COLORS: Record<string, string> = {
  "Full-time": "bg-[#e8f0fe] text-[#1a73e8]",
  "Remote":    "bg-[#e6f4ea] text-[#34a853]",
  "Internship":"bg-[#fef7e0] text-[#f29900]",
  "Contract":  "bg-[#fce8e6] text-[#ea4335]",
  "Part-time": "bg-[#f3e8fd] text-[#a142f4]",
};

export default function ZJobsPage() {
  const [activeType, setActiveType] = useState("All");
  const [activeDomain, setActiveDomain] = useState("All");
  const [searchInput, setSearchInput] = useState("");
  const [searchQ, setSearchQ] = useState("");
  const [locationInput, setLocationInput] = useState("");
  const [jobs, setJobs] = useState<any[]>([]);
  const [total, setTotal] = useState(0);
  const [stats, setStats] = useState<any>(null);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(true);
  const [selectedJob, setSelectedJob] = useState<any>(null);

  const fetchJobs = useCallback(async () => {
    setLoading(true);
    try {
      const data: any = searchQ
        ? await api.jobs.search(searchQ, page)
        : await api.jobs.getAll(page, 10, activeType, activeDomain);
      setJobs(data.data || []);
      setTotal(data.total || 0);
      if (data.data?.length > 0 && !selectedJob) setSelectedJob(data.data[0]);
    } catch {
      setJobs([]);
    } finally {
      setLoading(false);
    }
  }, [activeType, activeDomain, searchQ, page]);

  useEffect(() => {
    fetchJobs();
    api.jobs.stats().then(setStats).catch(() => {});
  }, [fetchJobs]);

  // Auto-seed if empty
  useEffect(() => {
    if (!loading && jobs.length === 0 && !searchQ) {
      api.jobs.seed().then(() => fetchJobs());
    }
  }, [loading, jobs.length, searchQ]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchQ(searchInput);
    setPage(1);
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Header */}
      <div className="bg-gradient-to-r from-[#202124] to-[#3c4043] py-12 px-6">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-3xl font-bold text-white flex items-center gap-3 mb-2">
            <Briefcase size={32}/> ZJobs
          </h1>
          <p className="text-gray-300 mb-6 text-sm">Find your dream job at top companies and startups</p>
          <form onSubmit={handleSearch} className="grid grid-cols-1 md:grid-cols-3 gap-3 max-w-3xl">
            <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3 md:col-span-2">
              <Search size={18} className="text-[#9aa0a6]"/>
              <input type="text" value={searchInput} onChange={e => setSearchInput(e.target.value)}
                placeholder="Job title, skills, company..."
                className="flex-1 outline-none text-sm text-[#202124] placeholder-[#9aa0a6]"/>
            </div>
            <div className="flex items-center gap-3 bg-white rounded-xl px-4 py-3">
              <MapPin size={18} className="text-[#9aa0a6]"/>
              <input type="text" value={locationInput} onChange={e => setLocationInput(e.target.value)}
                placeholder="Location or Remote"
                className="flex-1 outline-none text-sm text-[#202124] placeholder-[#9aa0a6]"/>
            </div>
            <button type="submit"
              className="md:col-span-3 w-32 px-6 py-2.5 bg-[#1a73e8] text-white text-sm font-medium rounded-xl hover:bg-[#1557b0] transition-colors">
              Search Jobs
            </button>
          </form>
        </div>
      </div>

      {/* Stats bar */}
      {stats && (
        <div className="bg-[#f8f9fa] border-b border-[#dadce0] py-3">
          <div className="max-w-5xl mx-auto px-6 flex gap-8 overflow-x-auto">
            {[
              { label: "Open Positions", value: stats.totalJobs || total, color: "#202124" },
              { label: "Remote Jobs", value: stats.remoteJobs, color: "#34a853" },
              { label: "Companies Hiring", value: stats.companies, color: "#1a73e8" },
            ].map(s => (
              <div key={s.label} className="text-center shrink-0">
                <p className="text-lg font-bold" style={{color:s.color}}>{s.value}</p>
                <p className="text-xs text-[#5f6368]">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      <div className="flex-1 max-w-5xl mx-auto w-full px-6 py-6">
        {/* Filters */}
        <div className="flex flex-col gap-2 mb-6">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {JOB_TYPES.map(t => (
              <button key={t} onClick={() => { setActiveType(t); setPage(1); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeType === t ? "bg-[#202124] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8eaed]"
                }`}>{t}
              </button>
            ))}
          </div>
          <div className="flex gap-2 overflow-x-auto pb-1">
            {DOMAINS.map(d => (
              <button key={d} onClick={() => { setActiveDomain(d); setPage(1); }}
                className={`px-3 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  activeDomain === d ? "bg-[#1a73e8] text-white" : "bg-[#f1f3f4] text-[#5f6368] hover:bg-[#e8f0fe]"
                }`}>{d}
              </button>
            ))}
          </div>
        </div>

        {searchQ && (
          <p className="text-sm text-[#5f6368] mb-4">
            {total} results for <strong>"{searchQ}"</strong>
            <button onClick={() => { setSearchQ(""); setSearchInput(""); }} className="ml-2 text-[#ea4335] text-xs hover:underline">Clear</button>
          </p>
        )}

        {loading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 size={32} className="animate-spin text-[#202124]"/>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
            {/* Job list */}
            <div className="lg:col-span-2 space-y-3">
              {jobs.length === 0 ? (
                <div className="text-center py-12 text-[#5f6368]">
                  <Briefcase size={48} className="text-[#dadce0] mx-auto mb-3"/>
                  <p>No jobs found. Try different filters.</p>
                </div>
              ) : jobs.map((job: any, i: number) => (
                <motion.div key={job.id || i} initial={{opacity:0,y:10}} animate={{opacity:1,y:0}} transition={{delay:i*0.04}}>
                  <button onClick={() => setSelectedJob(job)} className={`w-full text-left p-4 rounded-2xl border transition-all ${
                    selectedJob?.id === job.id
                      ? "border-[#1a73e8] bg-[#e8f0fe]"
                      : "border-[#f1f3f4] bg-white hover:border-[#dadce0] hover:shadow-sm"
                  }`}>
                    <div className="flex items-start gap-3">
                      <div className="w-10 h-10 bg-[#f8f9fa] rounded-xl flex items-center justify-center text-lg font-bold text-[#5f6368] shrink-0">
                        {job.company?.[0] || "C"}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="font-semibold text-[#202124] text-sm truncate">{job.title}</p>
                        <p className="text-xs text-[#5f6368] flex items-center gap-1 mt-0.5">
                          <Building2 size={11}/> {job.company}
                        </p>
                        <div className="flex items-center gap-2 mt-2 flex-wrap">
                          <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${TYPE_COLORS[job.type] || "bg-[#f1f3f4] text-[#5f6368]"}`}>
                            {job.type}
                          </span>
                          {job.salary && (
                            <span className="text-xs text-[#5f6368] flex items-center gap-1">
                              <DollarSign size={10}/> {job.salary}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </button>
                </motion.div>
              ))}

              {/* Pagination */}
              {jobs.length > 0 && (
                <div className="flex items-center justify-between pt-2">
                  <button onClick={() => setPage(p => Math.max(1,p-1))} disabled={page===1}
                    className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">
                    ← Prev
                  </button>
                  <span className="text-xs text-[#9aa0a6]">Page {page} · {total} jobs</span>
                  <button onClick={() => setPage(p => p+1)} disabled={jobs.length < 10}
                    className="px-4 py-2 text-sm text-[#1a73e8] border border-[#dadce0] rounded-full hover:bg-[#e8f0fe] disabled:opacity-40 transition-colors">
                    Next →
                  </button>
                </div>
              )}
            </div>

            {/* Job detail panel */}
            <div className="lg:col-span-3">
              {selectedJob ? (
                <div className="bg-white rounded-2xl border border-[#f1f3f4] p-6 sticky top-4">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-[#f8f9fa] rounded-2xl flex items-center justify-center text-3xl font-bold text-[#5f6368]">
                        {selectedJob.company?.[0] || "C"}
                      </div>
                      <div>
                        <h2 className="text-xl font-bold text-[#202124]">{selectedJob.title}</h2>
                        <p className="text-[#5f6368] flex items-center gap-1.5 mt-1">
                          <Building2 size={14}/> {selectedJob.company}
                        </p>
                      </div>
                    </div>
                    {selectedJob.isVerified && <Shield size={18} className="text-[#1a73e8]"/>}
                  </div>

                  <div className="flex flex-wrap gap-2 mb-5">
                    {selectedJob.type && (
                      <span className={`text-sm px-3 py-1 rounded-full font-medium ${TYPE_COLORS[selectedJob.type] || "bg-[#f1f3f4] text-[#5f6368]"}`}>
                        {selectedJob.type}
                      </span>
                    )}
                    {selectedJob.domain && (
                      <span className="text-sm px-3 py-1 rounded-full bg-[#f1f3f4] text-[#5f6368]">{selectedJob.domain}</span>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3 mb-5">
                    {selectedJob.location && (
                      <div className="flex items-center gap-2 text-sm text-[#5f6368]">
                        <MapPin size={15} className="text-[#ea4335]"/> {selectedJob.location}
                      </div>
                    )}
                    {selectedJob.salary && (
                      <div className="flex items-center gap-2 text-sm text-[#5f6368]">
                        <DollarSign size={15} className="text-[#34a853]"/> {selectedJob.salary}
                      </div>
                    )}
                    {selectedJob.createdAt && (
                      <div className="flex items-center gap-2 text-sm text-[#5f6368]">
                        <Clock size={15} className="text-[#1a73e8]"/> {new Date(selectedJob.createdAt).toLocaleDateString()}
                      </div>
                    )}
                  </div>

                  {selectedJob.description && (
                    <div className="mb-5">
                      <h3 className="font-semibold text-[#202124] mb-2">About the role</h3>
                      <p className="text-sm text-[#5f6368] leading-relaxed">{selectedJob.description}</p>
                    </div>
                  )}

                  {selectedJob.requirements && (
                    <div className="mb-5">
                      <h3 className="font-semibold text-[#202124] mb-2">Requirements</h3>
                      <p className="text-sm text-[#5f6368] leading-relaxed">{selectedJob.requirements}</p>
                    </div>
                  )}

                  <div className="flex gap-3">
                    <button className="flex-1 py-3 bg-[#1a73e8] text-white font-semibold rounded-xl hover:bg-[#1557b0] transition-colors">
                      Apply Now
                    </button>
                    <button className="px-4 py-3 border border-[#dadce0] rounded-xl hover:bg-[#f8f9fa] transition-colors text-[#5f6368]">
                      Save
                    </button>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-2xl border border-[#f1f3f4] p-12 text-center">
                  <Briefcase size={48} className="text-[#dadce0] mx-auto mb-3"/>
                  <p className="text-[#5f6368]">Select a job to see details</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
}
