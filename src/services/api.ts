import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import type { User } from "../types/User";
import type { RootState } from "../redux";

const BASE_URL = "http://localhost:3000/";

export type CreateUserDTO = {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  company: string;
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
    createUser: builder.mutation<User, CreateUserDTO>({
      query: (newUser) => ({
        url: "users",
        method: "POST",
        body: newUser,
      }),
    }),
  }),
});

export const { useLoginMutation, useGetUsersQuery, useCreateUserMutation } =
  api;
