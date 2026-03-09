import { useState } from "react";
import { ArrowRight, Plus, X, Trophy } from "lucide-react";

interface Extracurricular {
  category: string;
  activity: string;
}

interface ExtracurricularFormProps {
  data: any;
  onNext: (data: any) => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export function ExtracurricularForm({ data, onNext, onPrevious }: ExtracurricularFormProps) {
  const [formData, setFormData] = useState({
    extracurricular: [],
    ...data,
  });

  const [newActivity, setNewActivity] = useState({ category: "Sports", activity: "" });

  const addActivity = () => {
    if (newActivity.activity.trim()) {
      setFormData({
        ...formData,
        extracurricular: [...formData.extracurricular, newActivity],
      });
      setNewActivity({ category: "Sports", activity: "" });
    }
  };

  const removeActivity = (index: number) => {
    setFormData({
      ...formData,
      extracurricular: formData.extracurricular.filter((_: any, i: number) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case "Sports":
        return "bg-orange-100 text-orange-700";
      case "Arts":
        return "bg-purple-100 text-purple-700";
      case "Leadership":
        return "bg-blue-100 text-blue-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Sports, Arts & Personal Accomplishments</h2>
        <p className="text-gray-600">Extracurricular activities and personal achievements</p>
      </div>

      <div className="bg-orange-50 p-5 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Trophy className="w-5 h-5 text-orange-600" />
          <span>Extracurricular Activities</span>
        </h3>
        
        <div className="space-y-3 mb-4">
          <select
            value={newActivity.category}
            onChange={(e) => setNewActivity({ ...newActivity, category: e.target.value })}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          >
            <option value="Sports">Sports</option>
            <option value="Arts">Arts</option>
            <option value="Leadership">Leadership</option>
            <option value="Cultural">Cultural</option>
            <option value="Technical">Technical</option>
            <option value="Other">Other</option>
          </select>
          <input
            type="text"
            value={newActivity.activity}
            onChange={(e) => setNewActivity({ ...newActivity, activity: e.target.value })}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addActivity())}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="Activity description (e.g., State-level Badminton Player)"
          />
          <button
            type="button"
            onClick={addActivity}
            className="w-full flex items-center justify-center space-x-2 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
            <span>Add Activity</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {formData.extracurricular.map((activity: Extracurricular, index: number) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-4 bg-white rounded-lg border border-orange-100"
            >
              <div className="flex-1">
                <span className={`inline-block text-xs font-semibold px-2 py-1 rounded mb-2 ${getCategoryColor(activity.category)}`}>
                  {activity.category}
                </span>
                <p className="text-sm text-gray-900">{activity.activity}</p>
              </div>
              <button
                type="button"
                onClick={() => removeActivity(index)}
                className="text-gray-400 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {formData.extracurricular.length === 0 && (
          <div className="text-center py-8 text-gray-500">
            No activities added yet. Add your sports, arts, and other accomplishments above.
          </div>
        )}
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
