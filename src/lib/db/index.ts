import { SqliteLeadRepository } from "./sqlite-adapter";
import { SupabaseLeadRepository } from "./supabase-adapter";
import type { LeadRepository } from "./types";

let repo: LeadRepository | null = null;

export function getLeadRepository(): LeadRepository {
  if (repo) return repo;

  const provider = (process.env.DATABASE_PROVIDER || "sqlite").toLowerCase();
  if (process.env.VERCEL === "1" && provider !== "supabase") {
    throw new Error("Persistent database required on Vercel. Configure DATABASE_PROVIDER=supabase and server-side Supabase credentials.");
  }
  if (!["sqlite", "supabase"].includes(provider)) throw new Error("Unsupported DATABASE_PROVIDER");
  if (provider === "supabase") {
    repo = new SupabaseLeadRepository();
  } else {
    repo = new SqliteLeadRepository();
  }
  return repo;
}

export function resetLeadRepositoryForTesting(): void {
  repo = null;
}

export type * from "./types";
