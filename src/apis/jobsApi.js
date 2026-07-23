import { fetchBaseQuery } from "@reduxjs/toolkit/query";
import { createApi } from "@reduxjs/toolkit/query/react";

function mapJsonFakeryJob(job) {
  return {
    id: job.id,
    title: job.title,
    company: job.company,
    location: job.location,
    type: job.employment_type || "Full-time",
    salary:
      job.salary_from && job.salary_to
        ? `$${job.salary_from.toLocaleString()} - $${job.salary_to.toLocaleString()}`
        : "$--",
    tags: [job.job_category, job.is_remote_work ? "Remote" : "Onsite"].filter(
      Boolean,
    ),
    description: job.description,
  };
}

export const jobsApi = createApi({
  reducerPath: "jobsApi",
  baseQuery: fetchBaseQuery({
    baseUrl: "https://jsonfakery.com",
    prepareHeaders: (headers, { getState }) => {
      const token = getState().auth.token || getCookie("hireboard-token");

      if (token) {
        headers.set("Authorization", `Bearer ${token}`);
      }

      return headers;
    },
  }),
  tagTypes: ["Jobs"],
  endpoints: (builder) => ({
    getJobs: builder.query({
      query: () => "/jobs",
      transformResponse: (response) => (response || []).map(mapJsonFakeryJob),
      providesTags: ["Jobs"],
    }),
  }),
});

export const { useGetJobsQuery } = jobsApi;
