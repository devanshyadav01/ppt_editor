import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type Tool = "select" | "text" | "rect" | "circle" | "line" | "image";

export interface UIState {
  selectedTool: Tool;
  selectedObjectId: string | null;
}

const initialState: UIState = {
  selectedTool: "select",
  selectedObjectId: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    setTool(state, action: PayloadAction<Tool>) {
      state.selectedTool = action.payload;
    },
    setSelectedObjectId(state, action: PayloadAction<string | null>) {
      state.selectedObjectId = action.payload;
    },
  },
});

export const { setTool, setSelectedObjectId } = uiSlice.actions;
export default uiSlice.reducer;


