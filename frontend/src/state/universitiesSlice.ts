import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";
import { universityService } from "../services/api";
import type { UniversityHighlight } from "../types/university";

export const fetchHighlights = createAsyncThunk(
  'universities/fetchHighlights',
  async () => {
    const data = await universityService.getUniversities();
    const universities = data.results || data;
    return universities.slice(0, 6).map((u: any) => ({
      id: u.id.toString(),
      name: u.name,
      city: u.city,
      type: u.type,
      rank: u.ranking_tr || 0,
      employability: u.stats_employability || 0,
      intlRate: u.stats_intl_rate || 0,
      badge: undefined,
      coverImage: u.cover_image || "https://images.unsplash.com/photo-1562774053-701939374585?auto=format&fit=crop&w=1200&q=80",
      tags: (u.tags || []).map((t: any) => (typeof t === "string" ? t : t.name)),
    })) as UniversityHighlight[];
  }
);

type UniversitiesState = {
  highlights: UniversityHighlight[];
  status: 'idle' | 'loading' | 'succeeded' | 'failed';
  error: string | null;
  query: string;
};

const initialState: UniversitiesState = {
  highlights: [],
  status: 'idle',
  error: null,
  query: "",
};

const universitiesSlice = createSlice({
  name: "universities",
  initialState,
  reducers: {
    setQuery(state, action: PayloadAction<string>) {
      state.query = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchHighlights.pending, (state) => { state.status = 'loading'; })
      .addCase(fetchHighlights.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.highlights = action.payload;
      })
      .addCase(fetchHighlights.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.error.message || 'Hata oluştu';
      });
  },
});

export const { setQuery } = universitiesSlice.actions;
export default universitiesSlice.reducer;
