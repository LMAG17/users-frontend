import { useState } from "react";
import { useAppSelector } from "../redux";
import { useGetCompaniesQuery, useGetUsersQuery } from "../services/api";
import { useNavigate } from "react-router";

export default function Home() {
  const navigate = useNavigate();
  const { user } = useAppSelector((state) => state.auth);
  const { data: users } = useGetUsersQuery();
  const { data: companies } = useGetCompaniesQuery();
  const [page, setPage] = useState(1);
  const pageSize = 10;

  const start = (page - 1) * pageSize;
  const end = start + pageSize;
  const paginatedUsers = users?.slice(start, end);

  const onPressUser = (userId: number) => {
    navigate(`/user-detail/${userId}`);
  };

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
