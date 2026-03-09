import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { FileText, Users, TrendingUp, Clock, Plus, Eye, Edit, Download, FileSpreadsheet } from "lucide-react";
import { StatCard } from "../components/StatCard";
import { RecentDossiers } from "../components/RecentDossiers";
import { AddTraineeModal } from "../components/AddTraineeModal";
import { exportComprehensiveReport } from "../utils/exportUtils";
import { toast } from "sonner";

export function DashboardPage() {
  const navigate = useNavigate();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [trainees, setTrainees] = useState<any[]>([]);
  
  // Load trainees from localStorage on mount
  useEffect(() => {
    const savedTrainees = localStorage.getItem("trainees");
    if (savedTrainees) {
      setTrainees(JSON.parse(savedTrainees));
    } else {
      // Initialize with default data
      const defaultTrainees = [
        {
          id: "1",
          name: "Priya Sharma",
          email: "priya.sharma@cognizant.com",
          role: "Full Stack Developer",
          location: "Bangalore",
          status: "Active",
          dossiers: 2,
        },
        {
          id: "2",
          name: "Rahul Kumar",
          email: "rahul.kumar@cognizant.com",
          role: "Data Analyst",
          location: "Hyderabad",
          status: "Completed",
          dossiers: 1,
        },
        {
          id: "3",
          name: "Ananya Patel",
          email: "ananya.patel@cognizant.com",
          role: "UI/UX Designer",
          location: "Mumbai",
          status: "In Progress",
          dossiers: 1,
        },
      ];
      setTrainees(defaultTrainees);
      localStorage.setItem("trainees", JSON.stringify(defaultTrainees));
    }
  }, []);

  const [stats, setStats] = useState({
    totalDossiers: 24,
    totalTrainees: 18,
    completionRate: 87,
    pendingReviews: 5,
  });

  // Update stats when trainees change
  useEffect(() => {
    setStats({
      ...stats,
      totalTrainees: trainees.length,
      totalDossiers: trainees.reduce((sum, t) => sum + (t.dossiers || 0), 0),
    });
  }, [trainees]);

  const handleAddTrainee = (newTrainee: any) => {
    const updatedTrainees = [...trainees, newTrainee];
    setTrainees(updatedTrainees);
    localStorage.setItem("trainees", JSON.stringify(updatedTrainees));
    toast.success(`${newTrainee.name} added successfully!`);
  };

  const handleExportReport = () => {
    if (trainees.length === 0) {
      toast.error("No trainees to export");
      return;
    }
    exportComprehensiveReport(trainees, []);
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Overview of your dossier management system</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Dossiers"
          value={stats.totalDossiers}
          icon={FileText}
          color="blue"
          trend="+12%"
        />
        <StatCard
          title="Total Trainees"
          value={stats.totalTrainees}
          icon={Users}
          color="green"
          trend="+8%"
        />
        <StatCard
          title="Completion Rate"
          value={`${stats.completionRate}%`}
          icon={TrendingUp}
          color="purple"
          trend="+5%"
        />
        <StatCard
          title="Pending Reviews"
          value={stats.pendingReviews}
          icon={Clock}
          color="orange"
        />
      </div>

      {/* Quick Actions */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
        <h2 className="text-xl font-semibold text-gray-900 mb-4">Quick Actions</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <button
            onClick={() => navigate("/create-dossier")}
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all"
          >
            <Plus className="w-5 h-5" />
            <span className="font-medium">Create New Dossier</span>
          </button>
          <button
            onClick={() => setIsAddModalOpen(true)}
            className="flex items-center space-x-3 p-4 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-lg hover:from-green-700 hover:to-emerald-800 transition-all"
          >
            <Users className="w-5 h-5" />
            <span className="font-medium">Add New Trainee</span>
          </button>
          <button
            onClick={handleExportReport}
            className="flex items-center space-x-3 p-4 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 border border-gray-200 transition-all"
          >
            <FileSpreadsheet className="w-5 h-5" />
            <span className="font-medium">Export Reports</span>
          </button>
        </div>
      </div>

      {/* Recent Dossiers */}
      <RecentDossiers />

      {/* Add Trainee Modal */}
      <AddTraineeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTrainee}
      />
    </div>
  );
}