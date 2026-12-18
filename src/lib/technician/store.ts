import fs from "node:fs/promises";
import path from "node:path";
import { hashPassword } from "@/lib/auth/password";
import type { TechnicianProfile } from "@/types/technician";

const LOCAL_DATA_DIR = path.join(process.cwd(), ".data");
const TECH_DATA_FILE = path.join(LOCAL_DATA_DIR, "technicians.json");

interface TechnicianStoreData {
  technicians: TechnicianProfile[];
  assignments: Record<string, string>; // booking_id -> technicianId
}

let memoryFallback: TechnicianStoreData | null = null;

function buildSeedData(): TechnicianStoreData {
  // Production-এ demo technician account তৈরি হবে না — real account admin/apply flow দিয়ে আসবে।
  if (process.env.NODE_ENV === "production") {
    return { technicians: [], assignments: {} };
  }
  const now = new Date().toISOString();
  return {
    technicians: [
      {
        id: "TECH-101",
        name: "Md. Arif Hossain",
        phone: "01711-000101",
        email: "tech@rabbitservice.bd",
        passwordHash: hashPassword("rabbit1234"),
        skills: ["ac-servicing-repair", "refrigerator-freezer-repair", "electrical-servicing"],
        areas: ["Rampura", "Badda", "Banasree", "Khilgaon"],
        experienceYears: 6,
        bio: "Senior AC, refrigeration, and residential electrical specialist serving Rampura, Badda, and nearby Dhaka zones.",
        availability: "available",
        workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
        workingHours: "9:00 AM - 8:00 PM",
        status: "active",
        createdAt: now,
        updatedAt: now,
      },
      {
        id: "TECH-102",
        name: "Md. Kamrul Islam",
        phone: "01711-000102",
        email: "kamrul@rabbitservice.bd",
        passwordHash: hashPassword("rabbit1234"),
        skills: ["plumbing-water-line-repair", "sanitary-fittings-repair", "water-purifier-servicing"],
        areas: ["Mirpur", "Uttara", "Dhanmondi", "Mohammadpur"],
        experienceYears: 5,
        bio: "Plumbing, sanitary fittings, and water purifier installation & maintenance technician.",
        availability: "available",
        workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
        workingHours: "8:30 AM - 7:30 PM",
        status: "active",
        createdAt: now,
        updatedAt: now,
      },
    ],
    assignments: {},
  };
}

async function readStore(): Promise<TechnicianStoreData> {
  try {
    const raw = await fs.readFile(TECH_DATA_FILE, "utf-8");
    const parsed = JSON.parse(raw) as TechnicianStoreData;
    if (!Array.isArray(parsed.technicians)) {
      const seeded = buildSeedData();
      await writeStore(seeded);
      return seeded;
    }
    return {
      technicians: parsed.technicians,
      assignments: parsed.assignments || {},
    };
  } catch {
    if (memoryFallback) return memoryFallback;
    const seeded = buildSeedData();
    await writeStore(seeded);
    return seeded;
  }
}

async function writeStore(data: TechnicianStoreData): Promise<void> {
  memoryFallback = data;
  try {
    await fs.mkdir(LOCAL_DATA_DIR, { recursive: true });
    await fs.writeFile(TECH_DATA_FILE, JSON.stringify(data, null, 2), "utf-8");
  } catch {
    // Fallback to in-memory store if filesystem is read-only
  }
}

export async function findTechnicianByIdentifier(
  identifier: string
): Promise<TechnicianProfile | null> {
  const q = identifier.trim().toLowerCase();
  if (!q) return null;
  const store = await readStore();
  return (
    store.technicians.find(
      (t) =>
        t.id.toLowerCase() === q ||
        t.email.toLowerCase() === q ||
        t.phone.replace(/\D/g, "") === q.replace(/\D/g, "")
    ) || null
  );
}

export async function findTechnicianById(id: string): Promise<TechnicianProfile | null> {
  const store = await readStore();
  return store.technicians.find((t) => t.id === id) || null;
}

export async function createTechnician(params: {
  name: string;
  phone: string;
  email: string;
  password: string;
  skills: string[];
  areas: string[];
  experienceYears: number;
  bio: string;
}): Promise<TechnicianProfile> {
  const store = await readStore();
  const nextNum = 101 + store.technicians.length;
  const now = new Date().toISOString();

  const profile: TechnicianProfile = {
    id: `TECH-${nextNum}`,
    name: params.name.trim(),
    phone: params.phone.trim(),
    email: params.email.trim().toLowerCase(),
    passwordHash: hashPassword(params.password),
    skills: params.skills,
    areas: params.areas,
    experienceYears: params.experienceYears,
    bio: params.bio.trim(),
    availability: "available",
    workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu"],
    workingHours: "9:00 AM - 8:00 PM",
    status: "pending",
    createdAt: now,
    updatedAt: now,
  };

  store.technicians.push(profile);
  await writeStore(store);
  return profile;
}

export async function updateTechnicianProfile(
  id: string,
  updates: Partial<
    Pick<
      TechnicianProfile,
      | "name"
      | "phone"
      | "skills"
      | "areas"
      | "experienceYears"
      | "bio"
      | "availability"
      | "workingDays"
      | "workingHours"
    >
  >
): Promise<TechnicianProfile | null> {
  const store = await readStore();
  const idx = store.technicians.findIndex((t) => t.id === id);
  if (idx === -1) return null;

  store.technicians[idx] = {
    ...store.technicians[idx],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await writeStore(store);
  return store.technicians[idx];
}

export async function getJobAssignments(): Promise<Record<string, string>> {
  const store = await readStore();
  return store.assignments;
}

export async function assignJobToTechnician(
  bookingId: string,
  technicianId: string
): Promise<void> {
  const store = await readStore();
  store.assignments[bookingId] = technicianId;
  await writeStore(store);
}
