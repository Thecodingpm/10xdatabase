import { z } from 'zod'

// Developer signup validation
export const developerSignupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
  fullName: z.string().min(2, 'Full name is required'),
})

// Developer login validation
export const developerLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

// User signup validation (for developers' end users)
export const userSignupSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(8, 'Password must be at least 8 characters'),
})

// User login validation
export const userLoginSchema = z.object({
  email: z.string().email('Invalid email address'),
  password: z.string().min(1, 'Password is required'),
})

export type DeveloperSignupInput = z.infer<typeof developerSignupSchema>
export type DeveloperLoginInput = z.infer<typeof developerLoginSchema>
export type UserSignupInput = z.infer<typeof userSignupSchema>
export type UserLoginInput = z.infer<typeof userLoginSchema>

