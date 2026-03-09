import { useState } from "react";
import { ArrowRight, Plus, X } from "lucide-react";

interface ProjectFormProps {
  data: any;
  onNext: (data: any) => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export function ProjectForm({ data, onNext, onPrevious }: ProjectFormProps) {
  const [formData, setFormData] = useState({
    title: "",
    techStack: [],
    role: "",
    responsibilities: [],
    outcomes: [],
    ...data,
  });

  const [newTechStack, setNewTechStack] = useState("");
  const [newResponsibility, setNewResponsibility] = useState("");
  const [newOutcome, setNewOutcome] = useState("");

  const addItem = (field: "techStack" | "responsibilities" | "outcomes", value: string, setValue: (val: string) => void) => {
    if (value.trim()) {
      setFormData({
        ...formData,
        [field]: [...formData[field], value.trim()],
      });
      setValue("");
    }
  };

  const removeItem = (field: "techStack" | "responsibilities" | "outcomes", index: number) => {
    setFormData({
      ...formData,
      [field]: formData[field].filter((_: any, i: number) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Capstone Project</h2>
        <p className="text-gray-600">Details about the main project undertaken during training</p>
      </div>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Project Title *
          </label>
          <input
            type="text"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="E-Commerce Platform"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Role *
          </label>
          <input
            type="text"
            value={formData.role}
            onChange={(e) => setFormData({ ...formData, role: e.target.value })}
            required
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Full Stack Developer"
          />
        </div>

        <div className="bg-blue-50 p-5 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Tech Stack</h3>
          <div className="flex space-x-2 mb-3">
            <input
              type="text"
              value={newTechStack}
              onChange={(e) => setNewTechStack(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addItem("techStack", newTechStack, setNewTechStack))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Add technology (e.g., React, Node.js)"
            />
            <button
              type="button"
              onClick={() => addItem("techStack", newTechStack, setNewTechStack)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {formData.techStack.map((tech: string, index: number) => (
              <span
                key={index}
                className="inline-flex items-center space-x-1 px-3 py-1 bg-white border border-blue-200 rounded-full text-sm"
              >
                <span>{tech}</span>
                <button
                  type="button"
                  onClick={() => removeItem("techStack", index)}
                  className="text-gray-400 hover:text-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </span>
            ))}
          </div>
        </div>

        <div className="bg-indigo-50 p-5 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Key Responsibilities</h3>
          <div className="flex space-x-2 mb-3">
            <input
              type="text"
              value={newResponsibility}
              onChange={(e) => setNewResponsibility(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addItem("responsibilities", newResponsibility, setNewResponsibility))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Add responsibility"
            />
            <button
              type="button"
              onClick={() => addItem("responsibilities", newResponsibility, setNewResponsibility)}
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-2">
            {formData.responsibilities.map((resp: string, index: number) => (
              <div
                key={index}
                className="flex items-start space-x-2 p-3 bg-white rounded-lg"
              >
                <span className="flex-1 text-sm text-gray-700">{resp}</span>
                <button
                  type="button"
                  onClick={() => removeItem("responsibilities", index)}
                  className="text-gray-400 hover:text-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-green-50 p-5 rounded-lg">
          <h3 className="font-semibold text-gray-900 mb-3">Key Outcomes</h3>
          <div className="flex space-x-2 mb-3">
            <input
              type="text"
              value={newOutcome}
              onChange={(e) => setNewOutcome(e.target.value)}
              onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addItem("outcomes", newOutcome, setNewOutcome))}
              className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
              placeholder="Add outcome or achievement"
            />
            <button
              type="button"
              onClick={() => addItem("outcomes", newOutcome, setNewOutcome)}
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>
          <div className="space-y-2">
            {formData.outcomes.map((outcome: string, index: number) => (
              <div
                key={index}
                className="flex items-start space-x-2 p-3 bg-white rounded-lg"
              >
                <span className="flex-1 text-sm text-gray-700">{outcome}</span>
                <button
                  type="button"
                  onClick={() => removeItem("outcomes", index)}
                  className="text-gray-400 hover:text-red-600"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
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
          className="flex items-center space-x-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all"
        >
          <span>Next</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </form>
  );
}
