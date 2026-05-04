import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { Event } from '../types';

interface FavoritesState {
  items: Event[];
}

const initialState: FavoritesState = {
  items: [],
};

const favoritesSlice = createSlice({
  name: 'favorites',
  initialState,
  reducers: {
    toggleFavorite: (state, action: PayloadAction<Event>) => {
      const index = state.items.findIndex(
        e => e.event_date_id === action.payload.event_date_id,
      );
      if (index >= 0) {
        state.items.splice(index, 1);
      } else {
        state.items.push(action.payload);
      }
    },
  },
});

export const { toggleFavorite } = favoritesSlice.actions;
export default favoritesSlice.reducer;
