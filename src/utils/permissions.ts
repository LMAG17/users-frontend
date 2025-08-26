import type { User } from "../types/User";

export const userHasWriteCompanyPermissions = (user: User | null) => {
  if (!user) return false;
  return (
    user?.permissions.findIndex(
      (p) => p.permission.name === "write-company"
    ) !== -1
  );
};
export const userHasWritePermissions = (user: User | null) => {
  if (!user) return false;
  return (
    user?.permissions.findIndex((p) => p.permission.name === "write") !== -1
  );
};

export const userHasDeletePermissions = (user: User | null) => {
  if (!user) return false;
  return (
    user?.permissions.findIndex((p) => p.permission.name === "delete") !== -1
  );
};
