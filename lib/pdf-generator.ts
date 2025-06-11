// PDF generation utilities for resume export
export interface ResumeData {
  personalInfo: {
    name: string
    title: string
    email: string
    phone: string
    location: string
  }
  summary: string
  experience: Array<{
    title: string
    company: string
    startDate: string
    endDate: string
    description: string
  }>
  skills: Array<{
    name: string
    level: number
  }>
  education: Array<{
    degree: string
    school: string
    graduationDate: string
  }>
}

// Mock PDF generation - in real app, use jsPDF or similar
export const generateResumePDF = async (data: ResumeData, template = "modern"): Promise<Blob> => {
  // Mock implementation
  const pdfContent = `
    Resume for ${data.personalInfo.name}
    ${data.personalInfo.title}
    
    Contact: ${data.personalInfo.email} | ${data.personalInfo.phone}
    Location: ${data.personalInfo.location}
    
    Summary:
    ${data.summary}
    
    Experience:
    ${data.experience
      .map(
        (exp) => `
      ${exp.title} at ${exp.company}
      ${exp.startDate} - ${exp.endDate}
      ${exp.description}
    `,
      )
      .join("\n")}
    
    Skills:
    ${data.skills.map((skill) => `${skill.name}: ${skill.level}%`).join("\n")}
  `

  // Create a mock PDF blob
  return new Blob([pdfContent], { type: "application/pdf" })
}

export const downloadPDF = (blob: Blob, filename: string) => {
  const url = URL.createObjectURL(blob)
  const a = document.createElement("a")
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}

// Template configurations
export const resumeTemplates = {
  modern: {
    name: "Modern",
    colors: { primary: "#3b82f6", secondary: "#64748b" },
    fonts: { heading: "Inter", body: "Inter" },
  },
  classic: {
    name: "Classic",
    colors: { primary: "#1f2937", secondary: "#6b7280" },
    fonts: { heading: "Times New Roman", body: "Times New Roman" },
  },
  creative: {
    name: "Creative",
    colors: { primary: "#7c3aed", secondary: "#a855f7" },
    fonts: { heading: "Poppins", body: "Open Sans" },
  },
}
