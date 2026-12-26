//role Role type declaration applied on middleware auth.ts file 
export type Role = "admin" | "agent" | "user";
export const USER_ROLE = {
  admin: "admin",
  agent: "agent",
  user: "user",
} as const;
