import { createSlice } from "@reduxjs/toolkit";

const dataSlice = createSlice({
  name: "data",
  initialState: {
    rows: [],
    filter: "",
    sort: { field: "id", direction: "asc" },
    page: 1,
    pageSize: 5,
  },
  reducers: {
    setRows: (state, action) => {
      state.rows = action.payload;
    },
    setFilter: (state, action) => {
      state.filter = action.payload;
      state.page = 1;
    },
    setSort: (state, action) => {
      const { field } = action.payload;
      const isSameField = state.sort.field === field;
      state.sort = {
        field,
        direction: isSameField && state.sort.direction === "asc" ? "desc" : "asc",
      };
    },
    setPage: (state, action) => {
      state.page = action.payload;
    },
  },
});

export const { setRows, setFilter, setSort, setPage } = dataSlice.actions;
export default dataSlice.reducer;
