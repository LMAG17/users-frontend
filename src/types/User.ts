import type { Company } from "./Company";

export type User = {
  id: number;
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  company?: Company;
  position: string;
  permissions: UserPermissions[];
};

export type UserPermissions = {
  id: number;
  user: User;
  permission: Permission;
};

export type Permission = {
  id: number;
  name: "read" | "write" | "delete" | "write-company";
};
