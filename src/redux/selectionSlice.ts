import { createSlice, type PayloadAction } from "@reduxjs/toolkit";

interface SelectionState {
  quantities: Record<string, number>;
}

const initialState: SelectionState = {
  quantities: {},
};

const selectionSlice = createSlice({
  name: "selection",
  initialState,
  reducers: {
    increaseQuantity: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.quantities[id] = (state.quantities[id] || 0) + 1;
    },

    decreaseQuantity: (state, action: PayloadAction<string>) => {
      const id = action.payload;
      state.quantities[id] = Math.max(
        0,
        (state.quantities[id] || 0) - 1
      );
    },

    setQuantity: (
      state,
      action: PayloadAction<{ id: string; quantity: number }>
    ) => {
      const { id, quantity } = action.payload;
      state.quantities[id] = Math.max(0, quantity);
    },

    resetSelections: (state) => {
      state.quantities = {};
    },
  },
});

export const {
  increaseQuantity,
  decreaseQuantity,
  setQuantity,
  resetSelections,
} = selectionSlice.actions;

export default selectionSlice.reducer;