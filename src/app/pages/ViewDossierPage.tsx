import { useParams, useNavigate } from "react-router";
import { ArrowLeft, Download, Edit, Share2, Mail, Phone, MapPin, Code, Award, Trophy, Heart, Briefcase, Star, FileText } from "lucide-react";
import { exportToPPT } from "../utils/exportUtils";

export function ViewDossierPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  // Mock dossier data - replace with API call
  const dossier = {
    profile: {
      name: "Priya Sharma",
      education: "B.Tech in Computer Science",
      role: "Full Stack Developer",
      cognizantId: "CTS1234567",
      location: "Bangalore, India",
      email: "priya.sharma@cognizant.com",
      phone: "+91 98765 43210",
    },
    skills: {
      programming: ["JavaScript", "Python", "Java", "TypeScript"],
      frameworks: ["React", "Node.js", "Express", "MongoDB"],
      tools: ["Git", "Docker", "AWS", "Jenkins"],
      certifications: ["AWS Certified Developer", "React Professional"],
    },
    project: {
      title: "E-Commerce Platform",
      techStack: ["React", "Node.js", "MongoDB", "AWS"],
      role: "Full Stack Developer",
      responsibilities: [
        "Designed and developed responsive frontend using React",
        "Built RESTful APIs with Node.js and Express",
        "Implemented secure authentication and payment integration",
        "Deployed application on AWS with CI/CD pipeline",
      ],
      outcomes: [
        "Improved page load time by 40%",
        "Successfully handled 10,000+ concurrent users",
        "Reduced cart abandonment by 25%",
      ],
    },
    achievements: [
      { title: "Star Performer Award", description: "Q4 2025", type: "award" },
      { title: "Hackathon Winner", description: "GenC Innovation Challenge", type: "competition" },
      { title: "Publication", description: "Research paper on AI in Healthcare", type: "publication" },
    ],
    volunteering: [
      { title: "Code for Good", description: "Teaching programming to underprivileged children" },
      { title: "Tech Mentor", description: "Mentoring junior trainees in web development" },
    ],
    extracurricular: [
      { category: "Sports", activity: "State-level Badminton Player" },
      { category: "Arts", activity: "Classical Dance Performer" },
      { category: "Leadership", activity: "President, Coding Club" },
    ],
    strengths: [
      "Strong problem-solving and analytical thinking",
      "Excellent communication and presentation skills",
      "Team collaboration and leadership",
      "Quick learner and adaptable to new technologies",
      "Attention to detail and quality-focused",
    ],
  };

  const handleDownload = () => {
    // Implement PDF download functionality
    window.print();
  };

  const handleExportPPT = () => {
    exportToPPT(dossier);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 no-print">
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
                <h1 className="text-2xl font-bold text-gray-900">Dossier Preview</h1>
                <p className="text-gray-600">{dossier.profile.name}</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Share2 className="w-5 h-5" />
                <span>Share</span>
              </button>
              <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
                <Edit className="w-5 h-5" />
                <span>Edit</span>
              </button>
              <button
                onClick={handleExportPPT}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-700 text-white rounded-lg hover:from-purple-700 hover:to-pink-800 transition-all"
              >
                <FileText className="w-5 h-5" />
                <span>Export PPT</span>
              </button>
              <button
                onClick={handleDownload}
                className="flex items-center space-x-2 px-4 py-2 bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-lg hover:from-blue-700 hover:to-indigo-800 transition-all"
              >
                <Download className="w-5 h-5" />
                <span>Download PDF</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Dossier Content */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="bg-white rounded-xl shadow-lg border border-gray-200 overflow-hidden">
          {/* Profile Header */}
          <div className="bg-gradient-to-r from-blue-600 to-indigo-700 p-8 text-white">
            <div className="flex items-start justify-between">
              <div className="flex items-center space-x-6">
                <div className="w-24 h-24 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-4xl font-bold">
                  {dossier.profile.name.split(" ").map(n => n[0]).join("")}
                </div>
                <div>
                  <h2 className="text-3xl font-bold mb-2">{dossier.profile.name}</h2>
                  <p className="text-xl text-blue-100 mb-4">{dossier.profile.role}</p>
                  <div className="flex items-center space-x-4 text-blue-100">
                    <div className="flex items-center space-x-2">
                      <Mail className="w-4 h-4" />
                      <span>{dossier.profile.email}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Phone className="w-4 h-4" />
                      <span>{dossier.profile.phone}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <MapPin className="w-4 h-4" />
                      <span>{dossier.profile.location}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-8 space-y-8">
            {/* Education & Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Education</div>
                <div className="font-semibold text-gray-900">{dossier.profile.education}</div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <div className="text-sm text-gray-600 mb-1">Cognizant ID</div>
                <div className="font-semibold text-gray-900">{dossier.profile.cognizantId}</div>
              </div>
            </div>

            {/* Technical Skills */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Code className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Technical Skills</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="bg-blue-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Programming Languages</h4>
                  <div className="flex flex-wrap gap-2">
                    {dossier.skills.programming.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-indigo-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Frameworks & Technologies</h4>
                  <div className="flex flex-wrap gap-2">
                    {dossier.skills.frameworks.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-indigo-100 text-indigo-700 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-purple-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Tools & Platforms</h4>
                  <div className="flex flex-wrap gap-2">
                    {dossier.skills.tools.map((skill) => (
                      <span key={skill} className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium">
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
                <div className="bg-green-50 p-5 rounded-lg">
                  <h4 className="font-semibold text-gray-900 mb-3">Certifications</h4>
                  <div className="flex flex-wrap gap-2">
                    {dossier.skills.certifications.map((cert) => (
                      <span key={cert} className="px-3 py-1 bg-green-100 text-green-700 rounded-full text-sm font-medium">
                        {cert}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Capstone Project */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Briefcase className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Capstone Project</h3>
              </div>
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-100">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">{dossier.project.title}</h4>
                <div className="mb-4">
                  <span className="text-sm text-gray-600 font-medium">Tech Stack: </span>
                  <span className="text-sm text-gray-700">{dossier.project.techStack.join(", ")}</span>
                </div>
                <div className="mb-4">
                  <span className="text-sm text-gray-600 font-medium">Role: </span>
                  <span className="text-sm text-gray-700">{dossier.project.role}</span>
                </div>
                <div className="mb-3">
                  <h5 className="font-semibold text-gray-900 mb-2">Key Responsibilities:</h5>
                  <ul className="space-y-1">
                    {dossier.project.responsibilities.map((resp, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-blue-600 mr-2">•</span>
                        {resp}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <h5 className="font-semibold text-gray-900 mb-2">Key Outcomes:</h5>
                  <ul className="space-y-1">
                    {dossier.project.outcomes.map((outcome, index) => (
                      <li key={index} className="text-sm text-gray-700 flex items-start">
                        <span className="text-green-600 mr-2">✓</span>
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Achievements */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Award className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Achievements & Recognition</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dossier.achievements.map((achievement, index) => (
                  <div key={index} className="bg-yellow-50 p-5 rounded-lg border border-yellow-100">
                    <div className="flex items-center space-x-2 mb-2">
                      <Award className="w-5 h-5 text-yellow-600" />
                      <h4 className="font-semibold text-gray-900">{achievement.title}</h4>
                    </div>
                    <p className="text-sm text-gray-700">{achievement.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Volunteering */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Heart className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Volunteering Activities</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {dossier.volunteering.map((activity, index) => (
                  <div key={index} className="bg-pink-50 p-5 rounded-lg border border-pink-100">
                    <h4 className="font-semibold text-gray-900 mb-1">{activity.title}</h4>
                    <p className="text-sm text-gray-700">{activity.description}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Extracurricular */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Trophy className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Sports, Arts & Personal Accomplishments</h3>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {dossier.extracurricular.map((activity, index) => (
                  <div key={index} className="bg-orange-50 p-5 rounded-lg border border-orange-100">
                    <div className="text-xs font-semibold text-orange-600 uppercase mb-2">{activity.category}</div>
                    <p className="text-sm text-gray-900 font-medium">{activity.activity}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Strengths */}
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Star className="w-6 h-6 text-blue-600" />
                <h3 className="text-xl font-bold text-gray-900">Skills & Strengths</h3>
              </div>
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-100">
                <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {dossier.strengths.map((strength, index) => (
                    <li key={index} className="flex items-start space-x-2">
                      <Star className="w-5 h-5 text-purple-600 flex-shrink-0 mt-0.5" />
                      <span className="text-gray-700">{strength}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}