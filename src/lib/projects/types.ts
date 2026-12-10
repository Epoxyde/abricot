import type { User } from "@/lib/auth/types";

export type Project = {
  id: string;
  name: string;
  description: string | null;
  owner: User;
  members: User[];
  totalTasks: number;
  completedTasks: number | null;
};

export type ProjectFormState = {
  errors?: { name?: string; description?: string; contributors?: string };
  message?: string;
  createdId?: string;
};

export type UserSearchState = { users: User[]; message?: string };
