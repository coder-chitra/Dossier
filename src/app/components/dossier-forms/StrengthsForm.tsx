import { useState } from "react";
import { Save, Plus, X, Star } from "lucide-react";

interface StrengthsFormProps {
  data: any;
  onNext: (data: any) => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export function StrengthsForm({ data, onNext, onPrevious, isLastStep }: StrengthsFormProps) {
  const [formData, setFormData] = useState({
    strengths: [],
    ...data,
  });

  const [newStrength, setNewStrength] = useState("");

  const addStrength = () => {
    if (newStrength.trim()) {
      setFormData({
        ...formData,
        strengths: [...formData.strengths, newStrength.trim()],
      });
      setNewStrength("");
    }
  };

  const removeStrength = (index: number) => {
    setFormData({
      ...formData,
      strengths: formData.strengths.filter((_: any, i: number) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const suggestedStrengths = [
    "Strong problem-solving and analytical thinking",
    "Excellent communication and presentation skills",
    "Team collaboration and leadership",
    "Quick learner and adaptable to new technologies",
    "Attention to detail and quality-focused",
    "Time management and organizational skills",
    "Creative thinking and innovation",
    "Self-motivated and proactive",
  ];

  const addSuggestedStrength = (strength: string) => {
    if (!formData.strengths.includes(strength)) {
      setFormData({
        ...formData,
        strengths: [...formData.strengths, strength],
      });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Skills & Strengths</h2>
        <p className="text-gray-600">Soft skills, personal strengths, and key competencies</p>
      </div>

      <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-5 rounded-lg">
        <h3 className="font-semibold text-gray-900 mb-4 flex items-center space-x-2">
          <Star className="w-5 h-5 text-purple-600" />
          <span>Your Strengths</span>
        </h3>
        
        <div className="flex space-x-2 mb-4">
          <input
            type="text"
            value={newStrength}
            onChange={(e) => setNewStrength(e.target.value)}
            onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addStrength())}
            className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
            placeholder="Add a strength or soft skill"
          />
          <button
            type="button"
            onClick={addStrength}
            className="px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
          >
            <Plus className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2 mb-6">
          {formData.strengths.map((strength: string, index: number) => (
            <div
              key={index}
              className="flex items-start space-x-3 p-3 bg-white rounded-lg border border-purple-100"
            >
              <Star className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
              <span className="flex-1 text-gray-700">{strength}</span>
              <button
                type="button"
                onClick={() => removeStrength(index)}
                className="text-gray-400 hover:text-red-600"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {formData.strengths.length === 0 && (
          <div className="text-center py-8 text-gray-500 mb-6">
            No strengths added yet. Add your key strengths above or select from suggestions below.
          </div>
        )}

        <div>
          <h4 className="text-sm font-medium text-gray-700 mb-3">Suggested Strengths</h4>
          <div className="flex flex-wrap gap-2">
            {suggestedStrengths.map((strength, index) => (
              <button
                key={index}
                type="button"
                onClick={() => addSuggestedStrength(strength)}
                className={`text-sm px-3 py-1 rounded-full transition-colors ${
                  formData.strengths.includes(strength)
                    ? "bg-purple-200 text-purple-800 cursor-not-allowed"
                    : "bg-white border border-purple-200 text-purple-700 hover:bg-purple-50"
                }`}
                disabled={formData.strengths.includes(strength)}
              >
                {strength}
              </button>
            ))}
          </div>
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
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-700 text-white rounded-lg hover:from-green-700 hover:to-emerald-800 transition-all"
        >
          <Save className="w-5 h-5" />
          <span>{isLastStep ? "Create Dossier" : "Next"}</span>
        </button>
      </div>
    </form>
  );
}
