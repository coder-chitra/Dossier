import { toast } from "sonner";

// Export to CSV format
export function exportToCSV(data: any[], filename: string) {
  try {
    const headers = Object.keys(data[0] || {});
    const csvContent = [
      headers.join(","),
      ...data.map((row) =>
        headers.map((header) => {
          const value = row[header];
          return typeof value === "string" && value.includes(",")
            ? `"${value}"`
            : value;
        }).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `${filename}.csv`);
    link.style.visibility = "hidden";
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("Report exported successfully!");
  } catch (error) {
    toast.error("Failed to export report");
    console.error("Export error:", error);
  }
}

// Export dossier data as JSON for PPT generation
export function exportToPPT(dossierData: any) {
  try {
    // Create a text-based presentation outline
    const pptContent = generatePPTContent(dossierData);
    
    const blob = new Blob([pptContent], { type: "text/plain;charset=utf-8;" });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    
    link.setAttribute("href", url);
    link.setAttribute("download", `${dossierData.profile?.name || "dossier"}_presentation.txt`);
    link.style.visibility = "hidden";
    
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    
    toast.success("PPT outline exported successfully!");
  } catch (error) {
    toast.error("Failed to export PPT");
    console.error("PPT export error:", error);
  }
}

function generatePPTContent(data: any): string {
  let content = `DOSSIER PRESENTATION - ${data.profile?.name || "Trainee"}\n`;
  content += `${"=".repeat(60)}\n\n`;

  // Slide 1: Profile
  content += `SLIDE 1: CANDIDATE PROFILE\n`;
  content += `${"-".repeat(60)}\n`;
  content += `Name: ${data.profile?.name || "N/A"}\n`;
  content += `Education: ${data.profile?.education || "N/A"}\n`;
  content += `Role: ${data.profile?.role || "N/A"}\n`;
  content += `Cognizant ID: ${data.profile?.cognizantId || "N/A"}\n`;
  content += `Location: ${data.profile?.location || "N/A"}\n`;
  content += `Email: ${data.profile?.email || "N/A"}\n\n`;

  // Slide 2: Technical Skills
  content += `SLIDE 2: TECHNICAL SKILLS\n`;
  content += `${"-".repeat(60)}\n`;
  content += `Programming Languages:\n`;
  if (data.skills?.programming?.length > 0) {
    data.skills.programming.forEach((skill: string) => {
      content += `  • ${skill}\n`;
    });
  }
  content += `\nFrameworks & Technologies:\n`;
  if (data.skills?.frameworks?.length > 0) {
    data.skills.frameworks.forEach((skill: string) => {
      content += `  • ${skill}\n`;
    });
  }
  content += `\nTools & Platforms:\n`;
  if (data.skills?.tools?.length > 0) {
    data.skills.tools.forEach((skill: string) => {
      content += `  • ${skill}\n`;
    });
  }
  content += `\n`;

  // Slide 3: Capstone Project
  content += `SLIDE 3: CAPSTONE PROJECT\n`;
  content += `${"-".repeat(60)}\n`;
  content += `Project Title: ${data.project?.title || "N/A"}\n`;
  content += `Role: ${data.project?.role || "N/A"}\n`;
  content += `Tech Stack: ${data.project?.techStack?.join(", ") || "N/A"}\n\n`;
  content += `Key Responsibilities:\n`;
  if (data.project?.responsibilities?.length > 0) {
    data.project.responsibilities.forEach((resp: string) => {
      content += `  • ${resp}\n`;
    });
  }
  content += `\nKey Outcomes:\n`;
  if (data.project?.outcomes?.length > 0) {
    data.project.outcomes.forEach((outcome: string) => {
      content += `  • ${outcome}\n`;
    });
  }
  content += `\n`;

  // Slide 4: Achievements
  content += `SLIDE 4: ACHIEVEMENTS & RECOGNITION\n`;
  content += `${"-".repeat(60)}\n`;
  if (data.achievements?.length > 0) {
    data.achievements.forEach((achievement: any) => {
      content += `  • ${achievement.title} - ${achievement.description}\n`;
    });
  }
  content += `\n`;

  // Slide 5: Strengths
  content += `SLIDE 5: SKILLS & STRENGTHS\n`;
  content += `${"-".repeat(60)}\n`;
  if (data.strengths?.length > 0) {
    data.strengths.forEach((strength: string) => {
      content += `  • ${strength}\n`;
    });
  }
  content += `\n`;

  content += `${"=".repeat(60)}\n`;
  content += `END OF PRESENTATION\n`;

  return content;
}

// Export comprehensive report
export function exportComprehensiveReport(trainees: any[], dossiers: any[]) {
  try {
    const reportData = trainees.map((trainee) => ({
      Name: trainee.name,
      Email: trainee.email,
      Role: trainee.role,
      Location: trainee.location,
      Status: trainee.status,
      Dossiers: trainee.dossiers,
    }));

    exportToCSV(reportData, `trainees_report_${new Date().toISOString().split('T')[0]}`);
  } catch (error) {
    toast.error("Failed to generate report");
    console.error("Report generation error:", error);
  }
}
