import { useNavigate } from "react-router";
import { Eye, Calendar, User } from "lucide-react";

interface Dossier {
  id: string;
  traineeName: string;
  role: string;
  status: "Draft" | "Completed" | "Under Review";
  lastUpdated: string;
}

export function RecentDossiers() {
  const navigate = useNavigate();

  const dossiers: Dossier[] = [
    {
      id: "1",
      traineeName: "Priya Sharma",
      role: "Full Stack Developer",
      status: "Completed",
      lastUpdated: "2 days ago",
    },
    {
      id: "2",
      traineeName: "Rahul Kumar",
      role: "Data Analyst",
      status: "Under Review",
      lastUpdated: "5 days ago",
    },
    {
      id: "3",
      traineeName: "Ananya Patel",
      role: "UI/UX Designer",
      status: "Draft",
      lastUpdated: "1 week ago",
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-700";
      case "Under Review":
        return "bg-yellow-100 text-yellow-700";
      case "Draft":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-xl font-semibold text-gray-900 mb-4">Recent Dossiers</h2>
      <div className="space-y-4">
        {dossiers.map((dossier) => (
          <div
            key={dossier.id}
            className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-center space-x-4 flex-1">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center text-white font-semibold">
                {dossier.traineeName.split(" ").map(n => n[0]).join("")}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{dossier.traineeName}</h3>
                <p className="text-sm text-gray-600">{dossier.role}</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="text-right hidden sm:block">
                <div className={`inline-flex px-3 py-1 rounded-full text-xs font-medium ${getStatusColor(dossier.status)}`}>
                  {dossier.status}
                </div>
                <div className="text-xs text-gray-500 mt-1">{dossier.lastUpdated}</div>
              </div>
              <button
                onClick={() => navigate(`/dossier/${dossier.id}`)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
              >
                <Eye className="w-5 h-5" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
