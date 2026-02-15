"use client";

import { useState, useEffect } from "react";
import { CronBuilder } from "@/components/CronBuilder";
import { ExecutionTimeline } from "@/components/ExecutionTimeline";
import { CronJobCard } from "@/components/CronJobCard";
import { Toast } from "@/components/Toast";
import { cn, formatDate } from "@/lib/utils";
import { 
  Plus, 
  Settings, 
  LayoutDashboard, 
  Calendar,
  Search,
  Moon,
  Sun,
  Download,
  CheckCircle2,
  AlertCircle,
  Clock,
  Activity
} from "lucide-react";

interface CronJob {
  id: string;
  name: string;
  expression: string;
  description: string;
  createdAt: string;
  lastRun: string | null;
  nextRun: string;
  status: "active" | "paused";
  executionCount: number;
}

const INITIAL_JOBS: CronJob[] = [
  {
    id: "1",
    name: "Database Backup",
    expression: "0 2 * * *",
    description: "Daily full database backup to S3 storage with compression enabled",
    createdAt: "2024-01-15T08:30:00Z",
    lastRun: "2024-03-14T02:00:00Z",
    nextRun: "2024-03-15T02:00:00Z",
    status: "active",
    executionCount: 59
  },
  {
    id: "2",
    name: "Weekly Email Digest",
    expression: "0 9 * * 1",
    description: "Send aggregated weekly analytics report to marketing team",
    createdAt: "2024-01-20T14:22:00Z",
    lastRun: "2024-03-11T09:00:00Z",
    nextRun: "2024-03-18T09:00:00Z",
    status: "active",
    executionCount: 8
  },
  {
    id: "3",
    name: "Log Rotation",
    expression: "0 0 * * 0",
    description: "Archive and compress application logs older than 7 days",
    createdAt: "2024-02-01T10:15:00Z",
    lastRun: "2024-03-10T00:00:00Z",
    nextRun: "2024-03-17T00:00:00Z",
    status: "active",
    executionCount: 6
  },
  {
    id: "4",
    name: "Health Check Monitor",
    expression: "*/5 * * * *",
    description: "Ping all microservices endpoints and alert on failures",
    createdAt: "2024-02-05T16:45:00Z",
    lastRun: "2024-03-14T15:55:00Z",
    nextRun: "2024-03-14T16:00:00Z",
    status: "active",
    executionCount: 1728
  },
  {
    id: "5",
    name: "Monthly Report Generation",
    expression: "0 6 1 * *",
    description: "Generate financial reports and send to stakeholders",
    createdAt: "2024-02-10T09:30:00Z",
    lastRun: "2024-03-01T06:00:00Z",
    nextRun: "2024-04-01T06:00:00Z",
    status: "paused",
    executionCount: 1
  },
  {
    id: "6",
    name: "Cache Cleanup",
    expression: "30 3 * * *",
    description: "Clear expired Redis cache entries and optimize memory usage",
    createdAt: "2024-02-12T11:20:00Z",
    lastRun: "2024-03-14T03:30:00Z",
    nextRun: "2024-03-15T03:30:00Z",
    status: "active",
    executionCount: 31
  },
  {
    id: "7",
    name: "User Data Sync",
    expression: "0 */6 * * *",
    description: "Synchronize user profiles with CRM system every 6 hours",
    createdAt: "2024-02-15T13:10:00Z",
    lastRun: "2024-03-14T12:00:00Z",
    nextRun: "2024-03-14T18:00:00Z",
    status: "active",
    executionCount: 124
  },
  {
    id: "8",
    name: "Analytics Export",
    expression: "0 23 * * 5",
    description: "Export weekly analytics data to data warehouse",
    createdAt: "2024-02-18T15:40:00Z",
    lastRun: "2024-03-08T23:00:00Z",
    nextRun: "2024-03-15T23:00:00Z",
    status: "active",
    executionCount: 4
  },
  {
    id: "9",
    name: "Security Scan",
    expression: "0 4 * * 3",
    description: "Run vulnerability scan on all production containers",
    createdAt: "2024-02-20T08:25:00Z",
    lastRun: "2024-03-13T04:00:00Z",
    nextRun: "2024-03-20T04:00:00Z",
    status: "active",
    executionCount: 4
  },
  {
    id: "10",
    name: "Data Archive",
    expression: "0 1 15 * *",
    description: "Archive cold data to glacier storage on 15th of each month",
    createdAt: "2024-02-22T10:00:00Z",
    lastRun: "2024-02-15T01:00:00Z",
    nextRun: "2024-03-15T01:00:00Z",
    status: "active",
    executionCount: 1
  },
  {
    id: "11",
    name: "Notification Batch",
    expression: "*/15 8-18 * * 1-5",
    description: "Process notification queue every 15 minutes during business hours",
    createdAt: "2024-02-25T14:30:00Z",
    lastRun: "2024-03-14T15:45:00Z",
    nextRun: "2024-03-14T16:00:00Z",
    status: "active",
    executionCount: 336
  },
  {
    id: "12",
    name: "SSL Renewal Check",
    expression: "0 12 1 * *",
    description: "Check SSL certificate expiration and notify if less than 30 days",
    createdAt: "2024-02-28T09:15:00Z",
    lastRun: "2024-03-01T12:00:00Z",
    nextRun: "2024-04-01T12:00:00Z",
    status: "active",
    executionCount: 1
  },
  {
    id: "13",
    name: "Temp Files Cleanup",
    expression: "0 2 * * *",
    description: "Remove temporary files older than 24 hours from uploads directory",
    createdAt: "2024-03-01T11:45:00Z",
    lastRun: "2024-03-14T02:00:00Z",
    nextRun: "2024-03-15T02:00:00Z",
    status: "active",
    executionCount: 13
  },
  {
    id: "14",
    name: "Metrics Aggregation",
    expression: "0 */4 * * *",
    description: "Aggregate Prometheus metrics and generate dashboards",
    createdAt: "2024-03-03T16:20:00Z",
    lastRun: "2024-03-14T12:00:00Z",
    nextRun: "2024-03-14T16:00:00Z",
    status: "paused",
    executionCount: 72
  },
  {
    id: "15",
    name: "Backup Verification",
    expression: "0 5 * * 0",
    description: "Verify integrity of last week's backups and test restoration",
    createdAt: "2024-03-05T10:10:00Z",
    lastRun: "2024-03-10T05:00:00Z",
    nextRun: "2024-03-17T05:00:00Z",
    status: "active",
    executionCount: 2
  }
];

export default function Home() {
  const [activeTab, setActiveTab] = useState<"builder" | "dashboard" | "settings">("builder");
  const [jobs, setJobs] = useState<CronJob[]>(INITIAL_JOBS);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState<"date" | "name" | "status">("date");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [toast, setToast] = useState<{message: string, type: "success" | "error"} | null>(null);
  const [darkMode, setDarkMode] = useState(false);
  const [userName, setUserName] = useState("Alex Chen");
  
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({ name: "", expression: "* * * * *", description: "" });
  const [formErrors, setFormErrors] = useState<{name?: string, expression?: string}>({});

  useEffect(() => {
    const saved = localStorage.getItem("cronJobs");
    const savedDark = localStorage.getItem("darkMode");
    const savedUser = localStorage.getItem("userName");
    
    if (saved) {
      try {
        setJobs(JSON.parse(saved));
      } catch (e) {
        console.error("Failed to parse saved jobs");
      }
    }
    
    if (savedDark) setDarkMode(savedDark === "true");
    if (savedUser) setUserName(savedUser);
    
    setTimeout(() => setLoading(false), 600);
  }, []);

  useEffect(() => {
    if (!loading) localStorage.setItem("cronJobs", JSON.stringify(jobs));
  }, [jobs, loading]);

  useEffect(() => {
    localStorage.setItem("darkMode", darkMode.toString());
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem("userName", userName);
  }, [userName]);

  const filteredJobs = jobs
    .filter(job => 
      job.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.expression.includes(searchQuery)
    )
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "status") return a.status.localeCompare(b.status);
      return new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime();
    });

  const handleToggleStatus = (id: string) => {
    setJobs(prev => prev.map(job => 
      job.id === id 
        ? { ...job, status: job.status === "active" ? "paused" : "active" }
        : job
    ));
    const job = jobs.find(j => j.id === id);
    setToast({ 
      message: `${job?.name} ${job?.status === "active" ? "paused" : "activated"}`, 
      type: "success" 
    });
  };

  const handleDelete = (id: string) => {
    setDeletingId(id);
    setTimeout(() => {
      setJobs(prev => prev.filter(job => job.id !== id));
      setDeletingId(null);
      setToast({ message: "Job deleted successfully", type: "success" });
    }, 200);
  };

  const handleDuplicate = (id: string) => {
    const job = jobs.find(j => j.id === id);
    if (job) {
      const newJob: CronJob = {
        ...job,
        id: Date.now().toString(),
        name: `${job.name} (Copy)`,
        createdAt: new Date().toISOString(),
        status: "paused",
        executionCount: 0
      };
      setJobs(prev => [newJob, ...prev]);
      setToast({ message: "Job duplicated", type: "success" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const errors: {name?: string, expression?: string} = {};
    
    if (!formData.name.trim()) errors.name = "Name is required";
    if (!formData.expression.trim() || formData.expression.split(" ").length !== 5) {
      errors.expression = "Valid cron expression required (5 parts)";
    }
    
    if (Object.keys(errors).length > 0) {
      setFormErrors(errors);
      return;
    }
    
    const newJob: CronJob = {
      id: Date.now().toString(),
      name: formData.name,
      expression: formData.expression,
      description: formData.description,
      createdAt: new Date().toISOString(),
      lastRun: null,
      nextRun: new Date(Date.now() + 3600000).toISOString(),
      status: "active",
      executionCount: 0
    };
    
    setJobs(prev => [newJob, ...prev]);
    setFormData({ name: "", expression: "* * * * *", description: "" });
    setFormErrors({});
    setShowForm(false);
    setToast({ message: "Cron job created successfully", type: "success" });
  };

  const handleExport = () => {
    const data = JSON.stringify(jobs, null, 2);
    navigator.clipboard.writeText(data);
    setToast({ message: "Data copied to clipboard", type: "success" });
  };

  const activeCount = jobs.filter(j => j.status === "active").length;
  const totalExecutions = jobs.reduce((sum, j) => sum + j.executionCount, 0);
  const successRate = Math.round((jobs.filter(j => j.executionCount > 0).length / jobs.length) * 100);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#FFFEF0] dark:bg-[#1a1a1a] p-4 sm:p-8">
        <div className="max-w-6xl mx-auto space-y-6">
          <div className="h-16 bg-gray-200 dark:bg-gray-800 rounded skeleton" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1,2,3,4,5,6].map(i => (
              <div key={i} className="h-48 bg-gray-200 dark:bg-gray-800 rounded skeleton" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FFFEF0] dark:bg-[#1a1a1a] transition-colors">
      <nav className="sticky top-0 z-40 bg-white dark:bg-[#2a2a2a] border-b-4 border-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-14">
            <div className="flex items-center gap-2">
              <div className="bg-[#FF6B6B] border-2 border-black p-1.5">
                <Clock className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-lg tracking-tight">CRONMASTER</span>
            </div>
            
            <div className="flex items-center gap-1 sm:gap-2">
              {[
                { id: "builder", label: "Builder", icon: Calendar },
                { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
                { id: "settings", label: "Settings", icon: Settings },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={cn(
                    "flex items-center gap-1.5 px-2 sm:px-3 py-1.5 font-bold text-xs uppercase transition-all border-2",
                    activeTab === tab.id 
                      ? "bg-[#FF6B6B]/10 text-[#FF6B6B] border-[#FF6B6B]" 
                      : "border-transparent hover:bg-gray-100 dark:hover:bg-gray-800"
                  )}
                >
                  <tab.icon className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">{tab.label}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {activeTab === "builder" && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="space-y-6">
                <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                  <h2 className="font-bold text-lg mb-1">Expression Builder</h2>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
                    Click on time units to build your schedule visually
                  </p>
                  <CronBuilder 
                    value={formData.expression} 
                    onChange={(val) => setFormData(prev => ({ ...prev, expression: val }))} 
                  />
                </div>
                
                <ExecutionTimeline expression={formData.expression} />
              </div>
              
              <div className="space-y-6">
                <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-bold text-base sm:text-lg">New Cron Job</h3>
                    <button
                      onClick={() => setShowForm(!showForm)}
                      className="bg-[#FF6B6B] border-2 border-black text-white font-bold uppercase text-xs py-2 px-3 shadow-[4px_4px_0_0_#000] hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all flex items-center gap-1"
                    >
                      <Plus className="w-3 h-3" />
                      {showForm ? "Cancel" : "Add Job"}
                    </button>
                  </div>
                  
                  {showForm && (
                    <form onSubmit={handleSubmit} className="space-y-4">
                      <div>
                        <label className="block font-bold text-xs uppercase mb-1.5 tracking-wide">Job Name</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                          placeholder="e.g., Daily Database Backup"
                          className={cn(
                            "w-full h-9 px-3 border-2 border-black bg-transparent text-sm",
                            formErrors.name && "border-red-500"
                          )}
                        />
                        {formErrors.name && (
                          <p className="text-red-500 text-xs mt-1">{formErrors.name}</p>
                        )}
                      </div>
                      
                      <div>
                        <label className="block font-bold text-xs uppercase mb-1.5 tracking-wide">Description</label>
                        <textarea
                          value={formData.description}
                          onChange={(e) => setFormData(prev => ({ ...prev, description: e.target.value }))}
                          placeholder="e.g., Runs every night to backup PostgreSQL"
                          rows={3}
                          className="w-full px-3 py-2 border-2 border-black bg-transparent text-sm resize-none"
                        />
                      </div>
                      
                      <div>
                        <label className="block font-bold text-xs uppercase mb-1.5 tracking-wide">Cron Expression</label>
                        <input
                          type="text"
                          value={formData.expression}
                          readOnly
                          className={cn(
                            "w-full h-9 px-3 border-2 border-black bg-gray-100 dark:bg-[#1a1a1a] font-mono text-sm",
                            formErrors.expression && "border-red-500"
                          )}
                        />
                        {formErrors.expression && (
                          <p className="text-red-500 text-xs mt-1">{formErrors.expression}</p>
                        )}
                      </div>
                      
                      <button
                        type="submit"
                        className="w-full bg-[#FF6B6B] border-2 border-black text-white font-bold uppercase py-2.5 text-sm shadow-[4px_4px_0_0_#000] hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
                      >
                        Create Job
                      </button>
                    </form>
                  )}
                </div>
                
                <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-4 gap-3">
                    <h3 className="font-bold text-base sm:text-lg">Saved Jobs ({filteredJobs.length})</h3>
                    <div className="flex gap-2 w-full sm:w-auto">
                      <div className="relative flex-1 sm:flex-none">
                        <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-gray-500" />
                        <input
                          type="text"
                          placeholder="Search..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="h-8 w-full sm:w-40 pl-8 pr-2 border-2 border-black text-xs bg-transparent"
                        />
                      </div>
                      <select
                        value={sortBy}
                        onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
                        className="h-8 px-2 border-2 border-black text-xs bg-transparent"
                      >
                        <option value="date">Date</option>
                        <option value="name">Name</option>
                        <option value="status">Status</option>
                      </select>
                    </div>
                  </div>
                  
                  {filteredJobs.length === 0 ? (
                    <div className="text-center py-12 border-2 border-dashed border-gray-300 dark:border-gray-700">
                      <Clock className="w-10 h-10 mx-auto mb-3 text-gray-400" />
                      <p className="font-bold text-sm text-gray-600 dark:text-gray-400">No jobs found</p>
                      <button
                        onClick={() => setShowForm(true)}
                        className="mt-3 text-[#FF6B6B] font-bold text-xs hover:underline"
                      >
                        Add your first cron job
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4 max-h-[500px] overflow-y-auto pr-1">
                      {filteredJobs.map((job) => (
                        <CronJobCard
                          key={job.id}
                          job={job}
                          onToggle={handleToggleStatus}
                          onDelete={handleDelete}
                          onDuplicate={handleDuplicate}
                          isDeleting={deletingId === job.id}
                        />
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "dashboard" && (
          <div className="space-y-6">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Total Jobs</span>
                  <Clock className="w-4 h-4 text-[#FF6B6B]" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-variant-numeric">{jobs.length}</div>
              </div>
              
              <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Active</span>
                  <CheckCircle2 className="w-4 h-4 text-green-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold text-green-600 font-variant-numeric">{activeCount}</div>
              </div>
              
              <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Executions</span>
                  <Activity className="w-4 h-4 text-blue-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-variant-numeric">{totalExecutions.toLocaleString()}</div>
              </div>
              
              <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-gray-600 dark:text-gray-400 uppercase tracking-wide">Success Rate</span>
                  <AlertCircle className="w-4 h-4 text-purple-600" />
                </div>
                <div className="text-2xl sm:text-3xl font-bold font-variant-numeric">{successRate}%</div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
              <h3 className="font-bold text-base sm:text-lg mb-4">Recent Activity</h3>
              <div className="space-y-2">
                {jobs.slice(0, 5).map((job) => (
                  <div key={job.id} className="flex items-center justify-between p-3 border-2 border-black bg-gray-50 dark:bg-[#1a1a1a]">
                    <div className="min-w-0 flex-1">
                      <p className="font-bold text-sm truncate">{job.name}</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">
                        Last run: {job.lastRun ? formatDate(new Date(job.lastRun)) : "Never"}
                      </p>
                    </div>
                    <span className={cn(
                      "px-2 py-1 text-xs font-bold uppercase border-2 border-black ml-2 shrink-0",
                      job.status === "active" ? "bg-green-400" : "bg-gray-300"
                    )}>
                      {job.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {activeTab === "settings" && (
          <div className="max-w-xl mx-auto space-y-6">
            <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
              <h3 className="font-bold text-base sm:text-lg mb-6">User Preferences</h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block font-bold text-xs uppercase mb-1.5 tracking-wide">Display Name</label>
                  <input
                    type="text"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    className="w-full h-9 px-3 border-2 border-black bg-transparent text-sm"
                  />
                </div>
                
                <div className="flex items-center justify-between p-3 border-2 border-black bg-gray-50 dark:bg-[#1a1a1a]">
                  <div className="flex items-center gap-3">
                    {darkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
                    <div>
                      <p className="font-bold text-sm">Dark Mode</p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">Toggle between light and dark themes</p>
                    </div>
                  </div>
                  <button
                    onClick={() => setDarkMode(!darkMode)}
                    className={cn(
                      "w-12 h-6 border-2 border-black relative transition-all",
                      darkMode ? "bg-[#FF6B6B]" : "bg-gray-300"
                    )}
                  >
                    <div className={cn(
                      "absolute top-0.5 w-4 h-4 bg-white border-2 border-black transition-all",
                      darkMode ? "left-6" : "left-0.5"
                    )} />
                  </button>
                </div>
              </div>
            </div>
            
            <div className="bg-white dark:bg-[#2a2a2a] border-4 border-black shadow-[8px_8px_0_0_#000] p-4 sm:p-6">
              <h3 className="font-bold text-base sm:text-lg mb-4">Data Management</h3>
              <button
                onClick={handleExport}
                className="flex items-center gap-2 bg-[#FF6B6B] border-2 border-black text-white font-bold uppercase py-2.5 px-4 text-xs shadow-[4px_4px_0_0_#000] hover:translate-x-0.5 hover:-translate-y-0.5 active:shadow-none active:translate-x-0 active:translate-y-0 transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                Export Data to Clipboard
              </button>
              <p className="text-xs text-gray-600 dark:text-gray-400 mt-3">
                Copies all cron job configurations as JSON to your clipboard
              </p>
            </div>
          </div>
        )}
      </main>

      {toast && (
        <Toast 
          message={toast.message} 
          type={toast.type} 
          onClose={() => setToast(null)} 
        />
      )}
    </div>
  );
}