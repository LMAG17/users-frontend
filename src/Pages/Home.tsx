import { useEffect, useState } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../redux";
import {
  useGetCompaniesQuery,
  useGetUserByIdQuery,
  useGetUsersQuery,
} from "../services/api";
import { userHasWritePermissions } from "../utils/permissions";
import { onUpdateUser } from "../redux/slices/AuthSlice";

export default function Home() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);
  const { data: currentUser } = useGetUserByIdQuery(user?.id?.toString() ?? "");
  const { data: users } = useGetUsersQuery(undefined, {
    refetchOnFocus: true,
  });
  const { data: companies } = useGetCompaniesQuery(undefined, {
    refetchOnFocus: true,
  });
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedUsers = users?.slice(start, end);

  const onPressUser = (userId: number) => {
    if (userHasWritePermissions(user)) {
      navigate(`/user-detail/${userId}`);
    }
  };

  useEffect(() => {
    if (currentUser) {
      dispatch(onUpdateUser(currentUser!));
    }
  }, [currentUser]);

  return (
    <div className="max-w-5xl mx-auto p-6 ">
      <h1 className="text-2xl font-bold my-3">Bienvenido, {user?.name}!</h1>
      <h1 className="text-2xl font-bold mb-4">Usuarios</h1>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {paginatedUsers?.map((user) => (
          <div
            key={user.id}
            className="bg-white shadow rounded-xl p-4 flex items-center gap-4 hover:shadow-lg transition"
            onClick={() => onPressUser(user.id)}
          >
            <div>
              <h2 className="font-semibold">{user.name}</h2>
              <p className="text-sm text-gray-500">{user.email}</p>
              <p className="text-sm text-gray-500">{user.company?.name}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="flex justify-center mt-6 gap-2">
        <button
          onClick={() => setPage((p) => Math.max(p - 1, 1))}
          className="px-3 py-1 border rounded disabled:opacity-50"
          disabled={page === 1}
        >
          Prev
        </button>
        <span className="px-4 py-1">{page}</span>
        <button
          onClick={() => setPage((p) => p + 1)}
          className="px-3 py-1 border rounded disabled:opacity-50"
          disabled={end >= (users?.length ?? 0)}
        >
          Next
        </button>
      </div>

      <h1 className="text-2xl font-bold mb-4">Empresas</h1>

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {companies?.map((company) => (
          <div
            key={company.id}
            className="bg-white shadow rounded-xl p-4 flex items-center gap-4 hover:shadow-lg transition"
          >
            <div>
              <h2 className="font-semibold">{company.name}</h2>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
