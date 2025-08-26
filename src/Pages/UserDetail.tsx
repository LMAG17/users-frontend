import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { useParams } from "react-router";
import {
  useAssignPermissionMutation,
  useGetPermissionsQuery,
  useGetUserByIdQuery,
  useRemovePermissionMutation,
} from "../services/api";
import type { Permission } from "../types/User";

export default function UserDetail() {
  const userId = useParams<{ id: string }>().id;

  const { data: allPermissions } = useGetPermissionsQuery();
  const { data: user } = useGetUserByIdQuery(userId ?? "", {
    refetchOnMountOrArgChange: true,
  });
  const [assignPermission, { isLoading: isAssigning }] =
    useAssignPermissionMutation();
  const [removePermission, { isLoading: isRemoving }] =
    useRemovePermissionMutation();

  const loading = isAssigning || isRemoving;

  const [userPermissions, setUserPermissions] = useState<
    (string | undefined)[]
  >(user?.permissions.map((p) => p.permission.name) ?? []);

  const handleToggle = (perm: Permission) => {
    const hasPerm = userPermissions.includes(perm.name);
    let updated: (string | undefined)[];
    if (hasPerm) {
      updated = userPermissions.filter((p) => p !== perm.name);
      removePermission({ userId: Number(userId!), permissionId: perm.id });
    } else {
      updated = [...userPermissions, perm.name];
      assignPermission({ userId: Number(userId!), permissionId: perm.id });
    }
    setUserPermissions(updated);
  };

  useEffect(() => {
    if (user?.permissions) {
      setUserPermissions(user.permissions.map((p) => p.permission.name));
    }
  }, [user]);

  return (
    <div className="max-w-lg mx-auto bg-white shadow rounded-2xl p-6 space-y-6 border border-slate-100">
      <div className="space-y-1">
        {loading ? (
          <>
            <div className="h-6 w-40 bg-slate-200 rounded animate-pulse" />
            <div className="h-4 w-56 bg-slate-200 rounded animate-pulse mt-1" />
          </>
        ) : (
          <>
            <h2 className="text-xl font-semibold text-slate-900">
              {user?.name}
            </h2>
            <p className="text-sm text-slate-500">{user?.email}</p>
          </>
        )}
      </div>

      <div>
        <h3 className="text-lg font-medium text-slate-800 mb-3">Permisos</h3>
        <div className="space-y-3">
          {loading
            ? Array.from({ length: 5 }).map((_, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between rounded-xl border border-slate-200 p-3"
                >
                  <div className="h-4 w-32 bg-slate-200 rounded animate-pulse" />
                  <div className="h-6 w-11 bg-slate-200 rounded-full animate-pulse" />
                </div>
              ))
            : allPermissions?.map((perm) => {
                const enabled = userPermissions.includes(perm.name);
                return (
                  <motion.div
                    key={perm.id}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.2 }}
                    className="flex items-center justify-between rounded-xl border border-slate-200 p-3 hover:bg-slate-50"
                  >
                    <span className="text-sm text-slate-700">{perm.name}</span>
                    <button
                      type="button"
                      onClick={() => handleToggle(perm)}
                      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors ${
                        enabled ? "bg-blue-600" : "bg-slate-300"
                      }`}
                    >
                      <span
                        className={`inline-block h-5 w-5 transform rounded-full bg-white shadow transition-transform ${
                          enabled ? "translate-x-6" : "translate-x-1"
                        }`}
                      />
                    </button>
                  </motion.div>
                );
              })}
        </div>
      </div>
    </div>
  );
}
