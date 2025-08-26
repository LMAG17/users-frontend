import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { Permission, User } from "../types/User";
import type { RootState } from "../redux";

const BASE_URL = "http://localhost:3000/";

export type CreateUserDTO = {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  company: number;
  position: string;
};

export const api = createApi({
  reducerPath: "api",
  baseQuery: fetchBaseQuery({
    baseUrl: BASE_URL,
    prepareHeaders: (headers, { getState }) => {
      const token = (getState() as RootState).auth.token;
      console.log("State token", token);

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }
      return headers;
    },
  }),
  endpoints: (builder) => ({
    login: builder.mutation<
      { access_token: string; user: User },
      { email: string; password: string }
    >({
      query: (credentials) => ({
        url: "auth/login",
        method: "POST",
        body: credentials,
      }),
    }),
    getUsers: builder.query<User[], void>({
      query: () => "users",
    }),
    getUserById: builder.query<User, string>({
      query: (id) => `users/${id}`,
    }),
    createUser: builder.mutation<User, CreateUserDTO>({
      query: (newUser) => ({
        url: "users",
        method: "POST",
        body: newUser,
      }),
    }),
    getCompanies: builder.query<{ id: number; name: string }[], void>({
      query: () => "companies",
    }),
    createCompany: builder.mutation<
      { id: string; name: string },
      { name: string }
    >({
      query: (newCompany) => ({
        url: "companies",
        method: "POST",
        body: newCompany,
      }),
    }),
    getPermissions: builder.query<Permission[], void>({
      query: () => "permissions",
    }),
    assignPermission: builder.mutation<
      { success: boolean },
      { userId: number; permissionId: number }
    >({
      query: ({ userId, permissionId }) => ({
        url: `users/assign-permission`,
        method: "POST",
        body: { id: userId, permissionId },
      }),
    }),
    removePermission: builder.mutation<
      { success: boolean },
      { userId: number; permissionId: number }
    >({
      query: ({ userId, permissionId }) => ({
        url: `users/remove-permission`,
        method: "POST",
        body: { id: userId, permissionId },
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useGetUsersQuery,
  useGetUserByIdQuery,
  useCreateUserMutation,
  useGetCompaniesQuery,
  useCreateCompanyMutation,
  useGetPermissionsQuery,
  useAssignPermissionMutation,
  useRemovePermissionMutation,
} = api;
