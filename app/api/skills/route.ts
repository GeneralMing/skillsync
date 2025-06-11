import { type NextRequest, NextResponse } from "next/server"

// Mock skills data
const mockSkills = [
  { id: 1, name: "React", level: 85, category: "Frontend", tags: ["JavaScript", "UI"] },
  { id: 2, name: "Node.js", level: 78, category: "Backend", tags: ["JavaScript", "Server"] },
  { id: 3, name: "PostgreSQL", level: 72, category: "Database", tags: ["SQL", "Database"] },
]

export async function GET() {
  return NextResponse.json({ skills: mockSkills })
}

export async function POST(request: NextRequest) {
  const skillData = await request.json()

  // Mock skill creation
  const newSkill = {
    id: Date.now(),
    ...skillData,
    createdAt: new Date().toISOString(),
  }

  return NextResponse.json({ success: true, skill: newSkill })
}

export async function PUT(request: NextRequest) {
  const { id, ...updateData } = await request.json()

  // Mock skill update
  return NextResponse.json({
    success: true,
    skill: { id, ...updateData, updatedAt: new Date().toISOString() },
  })
}

export async function DELETE(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const id = searchParams.get("id")

  // Mock skill deletion
  return NextResponse.json({ success: true, deletedId: id })
}
