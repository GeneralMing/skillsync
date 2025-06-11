"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Download, Target, LogOut, Palette } from "lucide-react"
import Link from "next/link"
import { supabase, signOut } from "@/lib/supabase"

export default function ResumePage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("preview")
  const [skills, setSkills] = useState([])
  const [projects, setProjects] = useState([])
  const [userProfile, setUserProfile] = useState(null)
  const [resumeLoading, setResumeLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
      return
    }

    if (user) {
      loadResumeData()
    }
  }, [user, loading, router])

  const loadResumeData = async () => {
    try {
      // Load user profile
      const { data: profileData } = await supabase.from("users").select("*").eq("id", user.id).single()

      // Load skills
      const { data: skillsData } = await supabase
        .from("skills")
        .select("*")
        .eq("user_id", user.id)
        .order("proficiency_level", { ascending: false })

      // Load projects
      const { data: projectsData } = await supabase
        .from("projects")
        .select("*")
        .eq("user_id", user.id)
        .order("start_date", { ascending: false })

      setUserProfile(profileData)
      setSkills(skillsData || [])
      setProjects(projectsData || [])
    } catch (error) {
      console.error("Error loading resume data:", error)
    } finally {
      setResumeLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
  }

  const handleDownloadPDF = () => {
    // Mock PDF download - in a real app, you'd use a library like jsPDF or react-pdf
    const element = document.getElementById("resume-preview")
    if (element) {
      // This would be replaced with actual PDF generation
      alert("PDF download functionality would be implemented here using libraries like jsPDF or Puppeteer")
    }
  }

  if (loading || resumeLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Target className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading your resume...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <Target className="h-8 w-8 text-blue-600" />
            <span className="text-2xl font-bold text-gray-900">SkillSync</span>
          </div>
          <nav className="flex items-center space-x-6">
            <Link href="/dashboard" className="text-gray-600 hover:text-gray-900">
              Dashboard
            </Link>
            <Link href="/skills" className="text-gray-600 hover:text-gray-900">
              Skills
            </Link>
            <Link href="/portfolio" className="text-gray-600 hover:text-gray-900">
              Portfolio
            </Link>
            <Link href="/resume" className="text-blue-600 font-medium">
              Resume
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            <Button variant="outline" onClick={handleDownloadPDF}>
              <Download className="h-4 w-4 mr-2" />
              Download PDF
            </Button>
            <Button variant="outline" size="sm" onClick={handleSignOut}>
              <LogOut className="h-4 w-4 mr-2" />
              Sign Out
            </Button>
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center text-white font-medium">
              {user?.user_metadata?.full_name?.[0] || user?.email?.[0]?.toUpperCase()}
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume Builder</h1>
          <p className="text-gray-600">Create and customize your professional resume</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Left Sidebar - Templates */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center">
                  <Palette className="h-5 w-5 mr-2" />
                  Templates
                </CardTitle>
                <CardDescription>Choose a resume template</CardDescription>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="p-3 border border-blue-500 bg-blue-50 rounded-lg cursor-pointer">
                  <h4 className="font-medium">Modern</h4>
                  <p className="text-sm text-gray-600">Clean and contemporary design</p>
                </div>
                <div className="p-3 border border-gray-200 hover:border-gray-300 rounded-lg cursor-pointer">
                  <h4 className="font-medium">Classic</h4>
                  <p className="text-sm text-gray-600">Traditional professional layout</p>
                </div>
                <div className="p-3 border border-gray-200 hover:border-gray-300 rounded-lg cursor-pointer">
                  <h4 className="font-medium">Creative</h4>
                  <p className="text-sm text-gray-600">Unique design for creative roles</p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3">
            <Tabs value={activeTab} onValueChange={setActiveTab}>
              <TabsList className="grid w-full grid-cols-2">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="edit">Edit Content</TabsTrigger>
              </TabsList>

              <TabsContent value="preview" className="mt-6">
                {/* Resume Preview */}
                <Card className="bg-white shadow-lg" id="resume-preview">
                  <CardContent className="p-8">
                    {/* Header */}
                    <div className="text-center mb-8">
                      <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        {userProfile?.full_name || user?.user_metadata?.full_name || user?.email}
                      </h1>
                      <p className="text-xl text-gray-600 mb-4">Professional Developer</p>
                      <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
                        <span>{user?.email}</span>
                        {userProfile?.location && <span>{userProfile.location}</span>}
                        {userProfile?.website && <span>{userProfile.website}</span>}
                      </div>
                    </div>

                    {/* Summary */}
                    <div className="mb-8">
                      <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Professional Summary</h2>
                      <p className="text-gray-700 leading-relaxed">
                        {userProfile?.bio ||
                          "Experienced developer with expertise in modern web technologies. Passionate about creating efficient, scalable solutions and continuously learning new technologies to deliver exceptional results."}
                      </p>
                    </div>

                    {/* Skills */}
                    {skills.length > 0 && (
                      <div className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Technical Skills</h2>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                          {skills.map((skill, index) => (
                            <div key={index} className="flex items-center justify-between">
                              <span className="text-gray-700">{skill.name}</span>
                              <div className="flex">
                                {[...Array(5)].map((_, i) => (
                                  <div
                                    key={i}
                                    className={`w-2 h-2 rounded-full mr-1 ${
                                      i < skill.proficiency_level ? "bg-blue-600" : "bg-gray-300"
                                    }`}
                                  />
                                ))}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Projects */}
                    {projects.length > 0 && (
                      <div className="mb-8">
                        <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Projects</h2>
                        <div className="space-y-4">
                          {projects.map((project) => (
                            <div key={project.id}>
                              <h3 className="text-lg font-semibold text-gray-900">{project.title}</h3>
                              <p className="text-gray-700 mb-2">{project.description}</p>
                              <div className="text-sm text-gray-500">
                                {project.start_date && new Date(project.start_date).toLocaleDateString()}
                                {project.end_date && ` - ${new Date(project.end_date).toLocaleDateString()}`}
                                {project.is_ongoing && " - Present"}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Contact */}
                    <div>
                      <h2 className="text-xl font-bold text-gray-900 mb-3 border-b pb-2">Contact</h2>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-gray-700">
                        <div>
                          <p>
                            <strong>Email:</strong> {user?.email}
                          </p>
                          {userProfile?.location && (
                            <p>
                              <strong>Location:</strong> {userProfile.location}
                            </p>
                          )}
                        </div>
                        <div>
                          {userProfile?.website && (
                            <p>
                              <strong>Website:</strong> {userProfile.website}
                            </p>
                          )}
                          {userProfile?.github_username && (
                            <p>
                              <strong>GitHub:</strong> {userProfile.github_username}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="edit" className="mt-6">
                {/* Edit Form */}
                <div className="space-y-8">
                  {/* Personal Information */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Personal Information</CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Full Name</Label>
                        <Input
                          id="name"
                          defaultValue={userProfile?.full_name || user?.user_metadata?.full_name || ""}
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input id="email" defaultValue={user?.email || ""} />
                      </div>
                      <div>
                        <Label htmlFor="location">Location</Label>
                        <Input id="location" defaultValue={userProfile?.location || ""} />
                      </div>
                      <div>
                        <Label htmlFor="website">Website</Label>
                        <Input id="website" defaultValue={userProfile?.website || ""} />
                      </div>
                    </CardContent>
                  </Card>

                  {/* Summary */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Professional Summary</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Textarea
                        placeholder="Write a brief summary of your professional background..."
                        defaultValue={userProfile?.bio || ""}
                        rows={4}
                      />
                    </CardContent>
                  </Card>

                  {/* Skills Section */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Skills</CardTitle>
                      <CardDescription>
                        Your skills will be automatically populated from your skill tracking
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {skills.map((skill, index) => (
                          <div key={index} className="flex items-center justify-between p-3 border rounded">
                            <span className="font-medium">{skill.name}</span>
                            <Badge variant="secondary">Level {skill.proficiency_level}</Badge>
                          </div>
                        ))}
                      </div>
                      {skills.length === 0 && (
                        <div className="text-center py-8">
                          <p className="text-gray-500 mb-4">No skills added yet</p>
                          <Button asChild>
                            <Link href="/skills">Add Skills</Link>
                          </Button>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>
    </div>
  )
}
