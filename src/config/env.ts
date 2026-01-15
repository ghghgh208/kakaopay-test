import { z } from "zod"

const EnvSchema = z.object({
  // Public-ish (서버에서도 씀)
  APP_URL: z.string().url(),

  // Server-only
  KAKAOPAY_CID: z.string().min(1),
  KAKAOPAY_SECRET_KEY: z.string().min(1),
})

type Env = z.infer<typeof EnvSchema>

function loadEnv(): Env {
  const parsed = EnvSchema.safeParse({
    APP_URL: process.env.APP_URL,
    KAKAOPAY_CID: process.env.KAKAOPAY_CID,
    KAKAOPAY_SECRET_KEY: process.env.KAKAOPAY_SECRET_KEY,
  })

  if (!parsed.success) {
    console.error("❌ Invalid environment variables", parsed.error.flatten().fieldErrors)
    throw new Error("Invalid environment variables")
  }

  return parsed.data
}

export const env = loadEnv()
