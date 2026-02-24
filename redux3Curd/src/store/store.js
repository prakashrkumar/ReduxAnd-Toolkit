
import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react'
import { configureStore } from '@reduxjs/toolkit'

export const noteApi = createApi({
  reducerPath: 'noteApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'http://localhost:3000' }),
  tagTypes: ['note'],
  endpoints: (builder) => ({
    getNotes: builder.query({
      query: () => 'notes',
      providesTags: ['note'],
    }),
    addNote: builder.mutation({
      query: (newNote) => ({
        url: 'notes',
        method: 'POST',
        body: newNote,
      }),
      invalidatesTags: ['note'],
    }),
    updateName: builder.mutation({
      query: ({ id, ...updateNote }) => ({
        url: `notes/${id}`,
        method: 'PATCH',
        body: updateNote,
      }),
      invalidatesTags: ['note'],
    }),
    deleteNote: builder.mutation({
      query: (id) => ({
        url: `notes/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['note'],
    }),
  }),
})

export const store = configureStore({
  reducer: {
    [noteApi.reducerPath]: noteApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(noteApi.middleware),
})

export const {
  useGetNotesQuery,
  useAddNoteMutation,
  useUpdateNameMutation,
  useDeleteNoteMutation,
} = noteApi
