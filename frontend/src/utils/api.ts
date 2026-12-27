import type { SiteContent } from "@/lib/content";
import { SITE_URL } from "@/lib/site";

const configuredApiUrl = process.env.NEXT_PUBLIC_API_URL?.replace(/\/$/, "");

/** Browsers block plain-http calls from https pages, so fall back to this site's own /api proxy. */
const isMixedContent =
  typeof window !== "undefined" &&
  window.location.protocol === "https:" &&
  configuredApiUrl?.startsWith("http://");

export const API_BASE = configuredApiUrl && !isMixedContent ? configuredApiUrl : "/api";

export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  technologies: string[];
  category: string;
  image?: string | null;
  github: string | null;
  demo: string | null;
  featured: boolean;
  order: number;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  status: "UNREAD" | "READ" | "REPLIED" | "ARCHIVED";
  adminNotes?: string | null;
  createdAt: string;
  updatedAt?: string;
}

export interface Skill {
  id: string;
  category: string;
  name: string;
  proficiency: number;
  icon?: string | null;
  order: number;
}

export const FALLBACK_PROJECTS: Project[] = [
  {
    id: "proj-portfolio",
    number: "01",
    title: "Developer Portfolio",
    description:
      "This site: a personal portfolio with an admin dashboard for managing projects, skills and messages. A Next.js frontend and Express API on PostgreSQL, packaged with Docker and checked by GitHub Actions on every push.",
    technologies: ["Next.js 16", "TypeScript", "Tailwind CSS", "Node.js", "Express", "PostgreSQL", "Docker", "GitHub Actions"],
    category: "Full-Stack",
    image: "/projects/portfolio.jpg",
    github: "https://github.com/Tharusha2002-s/my-portfolio",
    demo: SITE_URL,
    featured: true,
    order: 1,
  },
  {
    id: "proj-1",
    number: "02",
    title: "TitanCore Construction",
    description:
      "A full-stack MERN web application built for a luxury construction company. The project includes a modern public website and a secure admin dashboard for managing projects, galleries, and job applications.",
    technologies: ["React", "Node.js", "Express", "MongoDB", "Tailwind CSS", "JWT authentication"],
    category: "Full-Stack",
    image: "/projects/titancore.jpg",
    github: "https://github.com/Tharusha2002-s/TitanCore",
    demo: "https://www.titancore.me/",
    featured: true,
    order: 2,
  },
  {
    id: "proj-2",
    number: "03",
    title: "RoadAware",
    description:
      "A real-time road safety and hazard management platform designed to empower citizens to report road hazards and assist authorities in tracking and resolving infrastructure issues efficiently.",
    technologies: ["React 19", "Vite", "JavaScript", "Tailwind CSS", "Leaflet Maps", "Recharts", "Node.js", "Express.js REST API", "MySQL 8"],
    category: "Full-Stack",
    image: null,
    github: "https://github.com/Pathum-Piyumal/RoadAware",
    demo: null,
    featured: true,
    order: 3,
  },
];

export const FALLBACK_SKILLS: Skill[] = [
  { id: "s-1", name: "Python", category: "AI & ML", proficiency: 90, order: 1 },
  { id: "s-2", name: "TensorFlow", category: "AI & ML", proficiency: 82, order: 2 },
  { id: "s-3", name: "OpenCV", category: "AI & ML", proficiency: 85, order: 3 },
  { id: "s-4", name: "Next.js", category: "Frontend", proficiency: 95, order: 4 },
  { id: "s-5", name: "TypeScript", category: "Language", proficiency: 92, order: 5 },
  { id: "s-6", name: "React", category: "Frontend", proficiency: 94, order: 6 },
  { id: "s-7", name: "Tailwind CSS", category: "Frontend", proficiency: 90, order: 7 },
  { id: "s-8", name: "Node.js", category: "Backend", proficiency: 90, order: 8 },
  { id: "s-9", name: "Express.js", category: "Backend", proficiency: 88, order: 9 },
  { id: "s-10", name: "PostgreSQL", category: "Database", proficiency: 88, order: 10 },
  { id: "s-11", name: "Prisma ORM", category: "Database", proficiency: 86, order: 11 },
  { id: "s-12", name: "Docker", category: "DevOps", proficiency: 85, order: 12 },
  { id: "s-13", name: "Hetzner Cloud", category: "Cloud", proficiency: 84, order: 13 },
  { id: "s-14", name: "GitHub Actions", category: "DevOps", proficiency: 86, order: 14 },
];

export interface AdminUser {
  id: string;
  name: string;
  username: string;
  email: string;
  role: string;
}

export interface DashboardStats {
  projects: {
    total: number;
    featured: number;
  };
  messages: {
    total: number;
    unread: number;
    replied: number;
  };
  skills: {
    total: number;
  };
  recentMessages: ContactMessage[];
  recentProjects: Project[];
  system: {
    status: string;
    uptimeSeconds: number;
    memoryRssMb: number;
    nodeVersion: string;
    platform: string;
    database: string;
    timestamp: string;
  };
}

// -------------------------------------------------------------
// Authentication Tokens & Session Storage Utilities
// -------------------------------------------------------------
/** Fired when the API rejects the stored token, so the admin area can return to the login page. */
export const SESSION_EXPIRED_EVENT = "admin-session-expired";

const TOKEN_KEY = "tharusha_admin_session_token";
const USER_KEY = "tharusha_admin_session_user";

export function getAuthToken(): string | null {
  if (typeof window === "undefined") return null;
  // Clear any legacy persistent tokens from localStorage to prevent auto-login
  try {
    localStorage.removeItem("tharusha_admin_token");
    localStorage.removeItem("tharusha_admin_user");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
  } catch {}

  return sessionStorage.getItem(TOKEN_KEY);
}

export function setAuthSession(token: string, admin: AdminUser): void {
  if (typeof window === "undefined") return;
  // Save in sessionStorage (cleared as soon as session/tab is closed)
  sessionStorage.setItem(TOKEN_KEY, token);
  sessionStorage.setItem(USER_KEY, JSON.stringify(admin));

  // Clear any persistent localStorage entries
  try {
    localStorage.removeItem("tharusha_admin_token");
    localStorage.removeItem("tharusha_admin_user");
  } catch {}

  // Only a marker that lets proxy.ts redirect signed-out visitors; the token itself stays out of
  // cookies, and the backend verifies it on every request.
  const secure = window.location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `admin_token=1; path=/; SameSite=Strict${secure}`;
}

export function clearAuthSession(): void {
  if (typeof window === "undefined") return;
  try {
    sessionStorage.removeItem(TOKEN_KEY);
    sessionStorage.removeItem(USER_KEY);
    localStorage.removeItem("tharusha_admin_token");
    localStorage.removeItem("tharusha_admin_user");
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_user");
  } catch {}
  document.cookie = "admin_token=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT; max-age=0; SameSite=Lax";
}

export function getCurrentAdmin(): AdminUser | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(USER_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

// -------------------------------------------------------------
// Generic API Client Wrapper
// -------------------------------------------------------------
export async function apiRequest<T = unknown>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const token = getAuthToken();
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(options.headers as Record<string, string>),
  };

  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  const url = endpoint.startsWith("http") ? endpoint : `${API_BASE}${endpoint}`;

  const response = await fetch(url, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    if (response.status === 401 && typeof window !== "undefined") {
      // If token expired while navigating in admin, clear session
      if (window.location.pathname.startsWith("/admin") && window.location.pathname !== "/admin/login") {
        clearAuthSession();
        window.dispatchEvent(new Event(SESSION_EXPIRED_EVENT));
      }
    }
    throw new Error(data.error || `HTTP error ${response.status}`);
  }

  return data as T;
}

// -------------------------------------------------------------
// Public Endpoints
// -------------------------------------------------------------
export async function submitContactMessage(payload: {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}): Promise<{ success: boolean; message: string }> {
  return await apiRequest<{ success: boolean; message: string }>("/contact", {
    method: "POST",
    body: JSON.stringify(payload),
  });
}

export async function checkServerHealth(): Promise<boolean> {
  try {
    const res = await fetch(`${API_BASE}/health`, { cache: "no-store" });
    return res.ok;
  } catch {
    return false;
  }
}

// -------------------------------------------------------------
// Admin Endpoints
// -------------------------------------------------------------
export async function adminLogin(identifier: string, password: string): Promise<{
  success: boolean;
  token: string;
  admin: AdminUser;
}> {
  return await apiRequest<{ success: boolean; token: string; admin: AdminUser }>("/auth/login", {
    method: "POST",
    body: JSON.stringify({ identifier, password }),
  });
}

export async function fetchCurrentAdminProfile(): Promise<AdminUser> {
  const res = await apiRequest<{ success: boolean; admin: AdminUser }>("/auth/me");
  return res.admin;
}

export async function fetchDashboardMetrics(): Promise<DashboardStats> {
  const res = await apiRequest<{ success: boolean; stats: DashboardStats }>("/stats/dashboard");
  return res.stats;
}

export async function fetchAllAdminProjects(): Promise<Project[]> {
  const res = await apiRequest<{ success: boolean; data: Project[] }>("/projects");
  return res.data || [];
}

export async function createProjectRecord(data: Partial<Project>): Promise<Project> {
  const res = await apiRequest<{ success: boolean; data: Project }>("/projects", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateProjectRecord(id: string, data: Partial<Project>): Promise<Project> {
  const res = await apiRequest<{ success: boolean; data: Project }>(`/projects/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function deleteProjectRecord(id: string): Promise<void> {
  await apiRequest(`/projects/${id}`, {
    method: "DELETE",
  });
}

export async function fetchAdminMessages(status?: string, search?: string): Promise<{
  messages: ContactMessage[];
  unreadCount: number;
}> {
  const params = new URLSearchParams();
  if (status && status !== "ALL") params.append("status", status);
  if (search) params.append("search", search);

  const qs = params.toString() ? `?${params.toString()}` : "";
  const res = await apiRequest<{ success: boolean; data: ContactMessage[]; unreadCount: number }>(
    `/contact/messages${qs}`
  );
  return {
    messages: res.data || [],
    unreadCount: res.unreadCount || 0,
  };
}

export async function updateMessageRecord(
  id: string,
  status: string,
  adminNotes?: string
): Promise<ContactMessage> {
  const res = await apiRequest<{ success: boolean; data: ContactMessage }>(`/contact/messages/${id}`, {
    method: "PATCH",
    body: JSON.stringify({ status, adminNotes }),
  });
  return res.data;
}

export async function deleteMessageRecord(id: string): Promise<void> {
  await apiRequest(`/contact/messages/${id}`, {
    method: "DELETE",
  });
}

export async function fetchAllAdminSkills(): Promise<Skill[]> {
  const res = await apiRequest<{ success: boolean; data: Skill[] }>("/skills");
  return res.data || [];
}

export async function createSkillRecord(data: Partial<Skill>): Promise<Skill> {
  const res = await apiRequest<{ success: boolean; data: Skill }>("/skills", {
    method: "POST",
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function updateSkillRecord(id: string, data: Partial<Skill>): Promise<Skill> {
  const res = await apiRequest<{ success: boolean; data: Skill }>(`/skills/${id}`, {
    method: "PUT",
    body: JSON.stringify(data),
  });
  return res.data;
}

export async function deleteSkillRecord(id: string): Promise<void> {
  await apiRequest(`/skills/${id}`, {
    method: "DELETE",
  });
}

export async function fetchSavedContent(): Promise<Partial<SiteContent>> {
  const res = await apiRequest<{ data: Partial<SiteContent> }>("/content");
  return res.data || {};
}

/** Saves the given texts. An empty text goes back to the original wording. */
export async function saveContent(values: Partial<SiteContent>): Promise<Partial<SiteContent>> {
  const res = await apiRequest<{ data: Partial<SiteContent> }>("/content", {
    method: "PUT",
    body: JSON.stringify({ values }),
  });
  return res.data || {};
}

export async function updateAdminPassword(currentPassword: string, newPassword: string): Promise<void> {
  await apiRequest("/auth/change-password", {
    method: "POST",
    body: JSON.stringify({ currentPassword, newPassword }),
  });
}
