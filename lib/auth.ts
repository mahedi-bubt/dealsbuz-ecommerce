import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface User {
  id: string
  email: string
  name: string
  avatar?: string
  createdAt: string
}

interface AuthStore {
  user: User | null
  isAuthenticated: boolean
  login: (email: string, password: string) => Promise<boolean>
  register: (name: string, email: string, password: string) => Promise<boolean>
  logout: () => void
  updateProfile: (updates: Partial<User>) => void
}

// Mock user database (in real app, this would be API calls)
const mockUsers: Array<User & { password: string }> = [
  {
    id: "1",
    email: "demo@example.com",
    password: "password123",
    name: "Demo User",
    avatar: "/diverse-user-avatars.png",
    createdAt: new Date().toISOString(),
  },
]

export const useAuth = create<AuthStore>()(
  persist(
    (set, get) => ({
      user: null,
      isAuthenticated: false,
      login: async (email: string, password: string) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        const user = mockUsers.find((u) => u.email === email && u.password === password)

        if (user) {
          const { password: _, ...userWithoutPassword } = user
          set({ user: userWithoutPassword, isAuthenticated: true })
          return true
        }
        return false
      },
      register: async (name: string, email: string, password: string) => {
        // Simulate API delay
        await new Promise((resolve) => setTimeout(resolve, 1000))

        // Check if user already exists
        const existingUser = mockUsers.find((u) => u.email === email)
        if (existingUser) {
          return false
        }

        const newUser: User & { password: string } = {
          id: Date.now().toString(),
          email,
          password,
          name,
          avatar: "/diverse-user-avatars.png",
          createdAt: new Date().toISOString(),
        }

        mockUsers.push(newUser)
        const { password: _, ...userWithoutPassword } = newUser
        set({ user: userWithoutPassword, isAuthenticated: true })
        return true
      },
      logout: () => {
        set({ user: null, isAuthenticated: false })
      },
      updateProfile: (updates: Partial<User>) => {
        const { user } = get()
        if (user) {
          const updatedUser = { ...user, ...updates }
          set({ user: updatedUser })

          // Update in mock database
          const userIndex = mockUsers.findIndex((u) => u.id === user.id)
          if (userIndex !== -1) {
            mockUsers[userIndex] = { ...mockUsers[userIndex], ...updates }
          }
        }
      },
    }),
    {
      name: "auth-storage",
    },
  ),
)
