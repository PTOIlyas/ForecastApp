import { createSlice } from '@reduxjs/toolkit';

export interface ThemeInterface {
  mode: 'light' | 'dark';
}

const initialState: ThemeInterface = {
  mode: 'light',
};

export const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    setTheme: (state, action: { payload: 'light' | 'dark' }) => {
      state.mode = action.payload;
    },
    toggleTheme: (state) => {
      state.mode = state.mode === 'light' ? 'dark' : 'light';
    },
  },
});

export const { setTheme, toggleTheme } = themeSlice.actions;
export const selectTheme = (state: { theme: ThemeInterface }) => state.theme.mode;
export default themeSlice.reducer;
