import { useState } from "react";
import { useNavigate } from "react-router";
import { ArrowLeft, Save, Eye } from "lucide-react";
import { ProfileForm } from "../components/dossier-forms/ProfileForm";
import { SkillsForm } from "../components/dossier-forms/SkillsForm";
import { ProjectForm } from "../components/dossier-forms/ProjectForm";
import { AchievementsForm } from "../components/dossier-forms/AchievementsForm";
import { ExtracurricularForm } from "../components/dossier-forms/ExtracurricularForm";
import { StrengthsForm } from "../components/dossier-forms/StrengthsForm";
import { toast } from "sonner";

export function CreateDossierPage() {
  const navigate = useNavigate();
  const [currentStep, setCurrentStep] = useState(0);
  const [dossierData, setDossierData] = useState<any>({
    profile: {},
    skills: {},
    projects: [],
    achievements: [],
    volunteering: [],
    extracurricular: [],
    strengths: [],
  });

  const steps = [
    { id: "profile", title: "Candidate Profile", component: ProfileForm },
    { id: "skills", title: "Technical Skills", component: SkillsForm },
    { id: "projects", title: "Capstone Project", component: ProjectForm },
    { id: "achievements", title: "Achievements", component: AchievementsForm },
    { id: "extracurricular", title: "Sports & Arts", component: ExtracurricularForm },
    { id: "strengths", title: "Skills & Strengths", component: StrengthsForm },
  ];

  const CurrentFormComponent = steps[currentStep].component;

  const handleNext = (data: any) => {
    setDossierData((prev: any) => ({
      ...prev,
      [steps[currentStep].id]: data,
    }));

    if (currentStep < steps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      handleSaveDossier();
    }
  };

  const handlePrevious = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleSaveDossier = () => {
    // Mock API call to save dossier
    toast.success("Dossier created successfully!");
    navigate("/dashboard");
  };

  const handlePreview = () => {
    // Navigate to preview with current data
    navigate("/dossier/preview", { state: { dossierData } });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => navigate("/dashboard")}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <ArrowLeft className="w-5 h-5" />
              </button>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Create New Dossier</h1>
                <p className="text-gray-600">Step {currentStep + 1} of {steps.length}</p>
              </div>
            </div>
            <button
              onClick={handlePreview}
              className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
            >
              <Eye className="w-5 h-5" />
              <span>Preview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex items-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex-1 relative">
                <div
                  className={`h-1 ${
                    index <= currentStep ? "bg-blue-600" : "bg-gray-200"
                  }`}
                />
                <div
                  className={`absolute -top-2 left-0 right-0 flex items-center justify-center ${
                    index === currentStep ? "opacity-100" : "opacity-50"
                  }`}
                >
                  <div
                    className={`w-5 h-5 rounded-full ${
                      index <= currentStep
                        ? "bg-blue-600"
                        : "bg-gray-300"
                    }`}
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center py-4">
            {steps.map((step, index) => (
              <div
                key={step.id}
                className={`flex-1 text-center text-xs font-medium ${
                  index === currentStep
                    ? "text-blue-600"
                    : index < currentStep
                    ? "text-gray-900"
                    : "text-gray-400"
                }`}
              >
                {step.title}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form Content */}
      <div className="max-w-4xl mx-auto px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
          <CurrentFormComponent
            data={dossierData[steps[currentStep].id]}
            onNext={handleNext}
            onPrevious={handlePrevious}
            isFirstStep={currentStep === 0}
            isLastStep={currentStep === steps.length - 1}
          />
        </div>
      </div>
    </div>
  );
}
