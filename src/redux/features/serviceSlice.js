import { indexSlice } from "./indexSlice";

export const serviceAPIs = indexSlice.injectEndpoints({
  endpoints: (builder) => ({
    getServicesByBranch: builder.query({
      query: (branchId) => ({
        url: `/services/get-services?branch_id=${branchId}`,
        method: "GET",
      }),
      providesTags: ["services"],
    }),
  }),
});

export const { useGetServicesByBranchQuery } = serviceAPIs;