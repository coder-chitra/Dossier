import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Search, Filter, Users, Eye, Plus, Mail } from "lucide-react";
import { AddTraineeModal } from "../components/AddTraineeModal";
import { toast } from "sonner";

interface Trainee {
  id: string;
  name: string;
  email: string;
  role: string;
  location: string;
  status: "Active" | "Completed" | "In Progress";
  dossiers: number;
}

export function TraineesPage() {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState("all");
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [trainees, setTrainees] = useState<Trainee[]>([]);

  // Load trainees from localStorage
  useEffect(() => {
    const savedTrainees = localStorage.getItem("trainees");
    if (savedTrainees) {
      setTrainees(JSON.parse(savedTrainees));
    } else {
      // Initialize with default data
      const defaultTrainees: Trainee[] = [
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
        {
          id: "4",
          name: "Arjun Reddy",
          email: "arjun.reddy@cognizant.com",
          role: "DevOps Engineer",
          location: "Chennai",
          status: "Active",
          dossiers: 3,
        },
      ];
      setTrainees(defaultTrainees);
      localStorage.setItem("trainees", JSON.stringify(defaultTrainees));
    }
  }, []);

  const handleAddTrainee = (newTrainee: Trainee) => {
    const updatedTrainees = [...trainees, newTrainee];
    setTrainees(updatedTrainees);
    localStorage.setItem("trainees", JSON.stringify(updatedTrainees));
    toast.success(`${newTrainee.name} added successfully!`);
  };

  const filteredTrainees = trainees.filter((trainee) => {
    const matchesSearch = trainee.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         trainee.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || trainee.role === filterRole;
    return matchesSearch && matchesRole;
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-100 text-green-700";
      case "Completed":
        return "bg-blue-100 text-blue-700";
      case "In Progress":
        return "bg-yellow-100 text-yellow-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="p-6 lg:p-8">
      {/* Header */}
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Trainees</h1>
          <p className="text-gray-600">Manage and view all trainee profiles ({trainees.length} total)</p>
        </div>
        <button
          onClick={() => setIsAddModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all"
        >
          <Plus className="w-5 h-5" />
          <span>Add Trainee</span>
        </button>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="relative">
            <Filter className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <select
              value={filterRole}
              onChange={(e) => setFilterRole(e.target.value)}
              className="w-full pl-11 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent appearance-none"
            >
              <option value="all">All Roles</option>
              <option value="Full Stack Developer">Full Stack Developer</option>
              <option value="Data Analyst">Data Analyst</option>
              <option value="UI/UX Designer">UI/UX Designer</option>
              <option value="DevOps Engineer">DevOps Engineer</option>
              <option value="Business Analyst">Business Analyst</option>
              <option value="Cloud Engineer">Cloud Engineer</option>
            </select>
          </div>
        </div>
      </div>

      {/* Trainees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredTrainees.map((trainee) => (
          <div
            key={trainee.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold text-lg">
                  {trainee.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{trainee.name}</h3>
                  <p className="text-sm text-gray-500">{trainee.role}</p>
                </div>
              </div>
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(trainee.status)}`}>
                {trainee.status}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Mail className="w-4 h-4" />
                <span className="truncate">{trainee.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <Users className="w-4 h-4" />
                <span>{trainee.location}</span>
              </div>
            </div>

            <div className="flex items-center justify-between pt-4 border-t border-gray-100">
              <span className="text-sm text-gray-600">
                {trainee.dossiers} {trainee.dossiers === 1 ? "dossier" : "dossiers"}
              </span>
              <button
                onClick={() => navigate(`/dossier/${trainee.id}`)}
                className="flex items-center space-x-1 text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                <Eye className="w-4 h-4" />
                <span>View</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {filteredTrainees.length === 0 && (
        <div className="text-center py-12">
          <Users className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <p className="text-gray-600">No trainees found matching your criteria</p>
        </div>
      )}

      {/* Add Trainee Modal */}
      <AddTraineeModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddTrainee}
      />
    </div>
  );
}