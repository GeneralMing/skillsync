import { type NextRequest, NextResponse } from "next/server"

// Mock authentication endpoints
export async function POST(request: NextRequest) {
  const { email, password, action } = await request.json()

  // Mock authentication logic
  if (action === "login") {
    // Simulate login validation
    if (email && password) {
      return NextResponse.json({
        success: true,
        user: {
          id: "1",
          email,
          name: "John Doe",
          token: "mock-jwt-token",
        },
      })
    }
    return NextResponse.json({ success: false, error: "Invalid credentials" }, { status: 401 })
  }

  if (action === "register") {
    // Simulate registration
    if (email && password) {
      return NextResponse.json({
        success: true,
        user: {
          id: "1",
          email,
          name: "John Doe",
          token: "mock-jwt-token",
        },
      })
    }
    return NextResponse.json({ success: false, error: "Registration failed" }, { status: 400 })
  }

  return NextResponse.json({ success: false, error: "Invalid action" }, { status: 400 })
}
