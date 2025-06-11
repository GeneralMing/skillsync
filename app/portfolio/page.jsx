"use client"

import { useState, useEffect } from "react"
import { useAuth } from "@/components/auth-provider"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ExternalLink, Github, Globe, Target, Calendar, TrendingUp, Code, Briefcase, LogOut } from "lucide-react"
import Link from "next/link"
import { supabase, signOut } from "@/lib/supabase"

export default function PortfolioPage() {
  const { user, loading } = useAuth()
  const router = useRouter()
  const [activeTab, setActiveTab] = useState("overview")
  const [skills, setSkills] = useState([])
  const [projects, setProjects] = useState([])
  const [userProfile, setUserProfile] = useState(null)
  const [portfolioLoading, setPortfolioLoading] = useState(true)

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login")
      return
    }

    if (user) {
      loadPortfolioData()
    }
  }, [user, loading, router])

  const loadPortfolioData = async () => {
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
        .order("created_at", { ascending: false })

      setUserProfile(profileData)
      setSkills(skillsData || [])
      setProjects(projectsData || [])
    } catch (error) {
      console.error("Error loading portfolio data:", error)
    } finally {
      setPortfolioLoading(false)
    }
  }

  const handleSignOut = async () => {
    await signOut()
    router.push("/")
  }

  if (loading || portfolioLoading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Target className="h-12 w-12 text-blue-600 mx-auto mb-4 animate-spin" />
          <p className="text-gray-600">Loading your portfolio...</p>
        </div>
      </div>
    )
  }

  const topSkills = skills.slice(0, 5)
  const skillsByCategory = skills.reduce((acc, skill) => {
    const category = skill.description?.includes("frontend")
      ? "Frontend"
      : skill.description?.includes("backend")
        ? "Backend"
        : skill.description?.includes("database")
          ? "Database"
          : "Other"

    if (!acc[category]) acc[category] = []
    acc[category].push(skill)
    return acc
  }, {})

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
            <Link href="/portfolio" className="text-blue-600 font-medium">
              Portfolio
            </Link>
            <Link href="/resume" className="text-gray-600 hover:text-gray-900">
              Resume
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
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
        {/* Hero Section */}
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-lg text-white p-8 mb-8">
          <div className="max-w-4xl">
            <h1 className="text-4xl font-bold mb-4">
              {userProfile?.full_name || user?.user_metadata?.full_name || user?.email}
            </h1>
            <p className="text-xl mb-4">Professional Developer</p>
            <p className="text-lg mb-6 opacity-90">
              {userProfile?.bio ||
                "Passionate about building amazing applications and continuously learning new technologies."}
            </p>
            <div className="flex flex-wrap gap-4">
              {userProfile?.github_username && (
                <Button variant="secondary">
                  <Github className="h-4 w-4 mr-2" />
                  GitHub
                </Button>
              )}
              {userProfile?.website && (
                <Button variant="secondary">
                  <Globe className="h-4 w-4 mr-2" />
                  Website
                </Button>
              )}
              {userProfile?.linkedin_username && (
                <Button variant="secondary">
                  <Briefcase className="h-4 w-4 mr-2" />
                  LinkedIn
                </Button>
              )}
            </div>
          </div>
        </div>

        {/* Navigation Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-8">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="skills">Skills</TabsTrigger>
            <TabsTrigger value="projects">Projects</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="mt-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2">
                <h2 className="text-2xl font-bold mb-6">Professional Overview</h2>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-4 mb-8">
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-blue-600">{skills.length}</div>
                      <p className="text-sm text-gray-600">Skills</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-green-600">{projects.length}</div>
                      <p className="text-sm text-gray-600">Projects</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="p-4 text-center">
                      <div className="text-2xl font-bold text-purple-600">
                        {skills.length > 0
                          ? Math.round(
                              (skills.reduce((acc, skill) => acc + (skill.proficiency_level || 0), 0) / skills.length) *
                                20,
                            )
                          : 0}
                        %
                      </div>
                      <p className="text-sm text-gray-600">Avg Proficiency</p>
                    </CardContent>
                  </Card>
                </div>

                {/* Recent Projects */}
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Projects</CardTitle>
                    <CardDescription>Latest work and contributions</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {projects.length > 0 ? (
                      <div className="space-y-4">
                        {projects.slice(0, 3).map((project) => (
                          <div key={project.id} className="border rounded-lg p-4">
                            <h3 className="font-semibold text-lg mb-2">{project.title}</h3>
                            <p className="text-gray-600 mb-3">{project.description}</p>
                            <div className="flex items-center justify-between">
                              <div className="text-sm text-gray-500">
                                {project.start_date && new Date(project.start_date).toLocaleDateString()}
                                {project.end_date && ` - ${new Date(project.end_date).toLocaleDateString()}`}
                                {project.is_ongoing && " - Ongoing"}
                              </div>
                              {project.link_url && (
                                <Button size="sm" variant="outline" asChild>
                                  <a href={project.link_url} target="_blank" rel="noopener noreferrer">
                                    <ExternalLink className="h-4 w-4 mr-2" />
                                    View
                                  </a>
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-8">
                        <p className="text-gray-500">No projects added yet.</p>
                        <Button className="mt-4" asChild>
                          <Link href="/projects">Add Your First Project</Link>
                        </Button>
                      </div>
                    )}
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Top Skills */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <TrendingUp className="h-5 w-5 mr-2" />
                      Top Skills
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {topSkills.map((skill, index) => (
                      <div key={index}>
                        <div className="flex justify-between mb-1">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-gray-500">{skill.proficiency_level * 20}%</span>
                        </div>
                        <Progress value={skill.proficiency_level * 20} className="h-2" />
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Contact Info */}
                <Card>
                  <CardHeader>
                    <CardTitle>Contact</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-2 text-sm">
                    <p className="flex items-center">
                      <Calendar className="h-4 w-4 mr-2" />
                      {userProfile?.location || "Location not specified"}
                    </p>
                    <p>{user?.email}</p>
                    {userProfile?.website && <p>{userProfile.website}</p>}
                  </CardContent>
                </Card>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="skills" className="mt-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Technical Skills</h2>
              <p className="text-gray-600">My technical expertise and proficiency levels</p>
            </div>

            {Object.keys(skillsByCategory).length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {Object.entries(skillsByCategory).map(([category, categorySkills]) => (
                  <Card key={category}>
                    <CardHeader>
                      <CardTitle className="flex items-center">
                        <Code className="h-5 w-5 mr-2" />
                        {category}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                      {categorySkills.map((skill, index) => (
                        <div key={index}>
                          <div className="flex justify-between mb-2">
                            <span className="font-medium">{skill.name}</span>
                            <span className="text-sm text-gray-500">{skill.proficiency_level * 20}%</span>
                          </div>
                          <Progress value={skill.proficiency_level * 20} className="h-3" />
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Code className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No skills added yet</h3>
                <p className="text-gray-600 mb-4">Start building your portfolio by adding your skills.</p>
                <Button asChild>
                  <Link href="/skills">Add Skills</Link>
                </Button>
              </div>
            )}
          </TabsContent>

          <TabsContent value="projects" className="mt-8">
            <div className="mb-6">
              <h2 className="text-2xl font-bold mb-2">Projects</h2>
              <p className="text-gray-600">A showcase of my development work and contributions</p>
            </div>

            {projects.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {projects.map((project) => (
                  <Card key={project.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                    <div className="relative">
                      {project.image_url ? (
                        <img
                          src={project.image_url || "/placeholder.svg"}
                          alt={project.title}
                          className="w-full h-48 object-cover"
                        />
                      ) : (
                        <div className="w-full h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                          <Code className="h-12 w-12 text-blue-600" />
                        </div>
                      )}
                      {project.is_ongoing && <Badge className="absolute top-2 right-2">Ongoing</Badge>}
                    </div>
                    <CardHeader>
                      <CardTitle className="text-lg">{project.title}</CardTitle>
                      <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                        <span>
                          {project.start_date && new Date(project.start_date).toLocaleDateString()}
                          {project.end_date && ` - ${new Date(project.end_date).toLocaleDateString()}`}
                          {project.is_ongoing && " - Present"}
                        </span>
                      </div>
                      {project.link_url && (
                        <Button size="sm" className="w-full" asChild>
                          <a href={project.link_url} target="_blank" rel="noopener noreferrer">
                            <ExternalLink className="h-4 w-4 mr-2" />
                            View Project
                          </a>
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <Briefcase className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No projects yet</h3>
                <p className="text-gray-600 mb-4">Showcase your work by adding your first project.</p>
                <Button asChild>
                  <Link href="/projects">Add Project</Link>
                </Button>
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
