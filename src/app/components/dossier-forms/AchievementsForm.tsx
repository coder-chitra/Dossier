import { useState } from "react";
import { ArrowRight, Plus, X, Award } from "lucide-react";

interface Achievement {
  title: string;
  description: string;
  type: string;
}

interface AchievementsFormProps {
  data: any;
  onNext: (data: any) => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export function AchievementsForm({ data, onNext, onPrevious }: AchievementsFormProps) {
  const [formData, setFormData] = useState({
    achievements: [],
    volunteering: [],
    ...data,
  });

  const [newAchievement, setNewAchievement] = useState({ title: "", description: "", type: "award" });
  const [newVolunteering, setNewVolunteering] = useState({ title: "", description: "" });

  const addAchievement = () => {
    if (newAchievement.title.trim()) {
      setFormData({
        ...formData,
        achievements: [...formData.achievements, newAchievement],
      });
      setNewAchievement({ title: "", description: "", type: "award" });
    }
  };

  const addVolunteering = () => {
    if (newVolunteering.title.trim()) {
      setFormData({
        ...formData,
        volunteering: [...formData.volunteering, newVolunteering],
      });
      setNewVolunteering({ title: "", description: "" });
    }
  };

  const removeAchievement = (index: number) => {
    setFormData({
      ...formData,
      achievements: formData.achievements.filter((_: any, i: number) => i !== index),
    });
  };

  const removeVolunteering = (index: number) => {
    setFormData({
      ...formData,
      volunteering: formData.volunteering.filter((_: any, i: number) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Achievements & Volunteering</h2>
        <p className="text-gray-600">Awards, recognitions, and community contributions</p>
      </div>

      {/* Achievements Section */}
      <div className="bg-yellow-50 p-5 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Award className="w-5 h-5 text-yellow-600" />
          <span>Achievements & Awards</span>
        </h3>
        
        <div className="space-y-3 mb-4">
          <input
            type="text"
            value={newAchievement.title}
            onChange={(e) => setNewAchievement({ ...newAchievement, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="Achievement title (e.g., Star Performer Award)"
          />
          <input
            type="text"
            value={newAchievement.description}
            onChange={(e) => setNewAchievement({ ...newAchievement, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="Description (e.g., Q4 2025)"
          />
          <select
            value={newAchievement.type}
            onChange={(e) => setNewAchievement({ ...newAchievement, type: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="award">Award</option>
            <option value="competition">Competition</option>
            <option value="publication">Publication</option>
            <option value="recognition">Recognition</option>
          </select>
          <button
            type="button"
            onClick={addAchievement}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Achievement</span>
          </button>
        </div>

        <div className="space-y-2">
          {formData.achievements.map((achievement: Achievement, index: number) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-yellow-100"
            >
              <Award className="w-5 h-5 text-yellow-600 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{achievement.title}</h4>
                <p className="text-sm text-gray-600">{achievement.description}</p>
                <span className="inline-block mt-1 text-xs px-2 py-0.5 bg-yellow-100 text-yellow-700 rounded">
                  {achievement.type}
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeAchievement(index)}
                className="text-gray-400 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Volunteering Section */}
      <div className="bg-pink-50 p-5 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-4">Volunteering Activities</h3>
        
        <div className="space-y-3 mb-4">
          <input
            type="text"
            value={newVolunteering.title}
            onChange={(e) => setNewVolunteering({ ...newVolunteering, title: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="Activity title (e.g., Code for Good)"
          />
          <input
            type="text"
            value={newVolunteering.description}
            onChange={(e) => setNewVolunteering({ ...newVolunteering, description: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="Description"
          />
          <button
            type="button"
            onClick={addVolunteering}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-pink-600 text-white rounded-lg hover:bg-pink-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Volunteering Activity</span>
          </button>
        </div>

        <div className="space-y-2">
          {formData.volunteering.map((activity: any, index: number) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-pink-100"
            >
              <div className="flex-1">
                <h4 className="font-medium text-gray-900">{activity.title}</h4>
                <p className="text-sm text-gray-600">{activity.description}</p>
              </div>
              <button
                type="button"
                onClick={() => removeVolunteering(index)}
                className="text-gray-400 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex justify-between pt-6">
        <button
          type="button"
          onClick={onPrevious}
          className="px-6 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
        >
          Previous
        </button>
        <button
          type="submit"
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all"
        >
          <span>Next</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
}
