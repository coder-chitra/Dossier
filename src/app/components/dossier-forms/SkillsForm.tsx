import { useState } from "react";
import { ArrowRight, Plus, X } from "lucide-react";

interface SkillsFormProps {
  data: any;
  onNext: (data: any) => void;
  onPrevious: () => void;
  isFirstStep: boolean;
  isLastStep: boolean;
}

export function SkillsForm({ data, onNext, onPrevious }: SkillsFormProps) {
  const [formData, setFormData] = useState({
    programming: [],
    frameworks: [],
    tools: [],
    certifications: [],
    ...data,
  });

  const [newSkill, setNewSkill] = useState({
    programming: "",
    frameworks: "",
    tools: "",
    certifications: "",
  });

  const addSkill = (category: keyof typeof newSkill) => {
    if (newSkill[category].trim()) {
      setFormData({
        ...formData,
        [category]: [...(formData[category] as string[]), newSkill[category].trim()],
      });
      setNewSkill({ ...newSkill, [category]: "" });
    }
  };

  const removeSkill = (category: keyof typeof formData, index: number) => {
    setFormData({
      ...formData,
      [category]: (formData[category] as string[]).filter((_, i) => i !== index),
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  const SkillCategory = ({ 
    title, 
    category, 
    placeholder 
  }: { 
    title: string; 
    category: keyof typeof newSkill; 
    placeholder: string;
  }) => (
    <div className="bg-gray-50 p-5 rounded-lg">
      <h3 className="font-semibold text-gray-900 mb-3">{title}</h3>
      <div className="flex space-x-2 mb-3">
        <input
          type="text"
          value={newSkill[category]}
          onChange={(e) => setNewSkill({ ...newSkill, [category]: e.target.value })}
          onKeyPress={(e) => e.key === "Enter" && (e.preventDefault(), addSkill(category))}
          className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder={placeholder}
        />
        <button
          type="button"
          onClick={() => addSkill(category)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>
      <div className="flex flex-wrap gap-2">
        {(formData[category] as string[]).map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center space-x-1 px-3 py-1 bg-white border border-gray-200 rounded-full text-sm"
          >
            <span>{skill}</span>
            <button
              type="button"
              onClick={() => removeSkill(category, index)}
              className="text-gray-400 hover:text-red-600"
            >
              <X className="w-4 h-4" />
            </button>
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Technical Skills</h2>
        <p className="text-gray-600">Add programming languages, frameworks, tools, and certifications</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <SkillCategory
          title="Programming Languages"
          category="programming"
          placeholder="e.g., JavaScript, Python"
        />
        <SkillCategory
          title="Frameworks & Technologies"
          category="frameworks"
          placeholder="e.g., React, Node.js"
        />
        <SkillCategory
          title="Tools & Platforms"
          category="tools"
          placeholder="e.g., Git, Docker"
        />
        <SkillCategory
          title="Certifications"
          category="certifications"
          placeholder="e.g., AWS Certified Developer"
        />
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
