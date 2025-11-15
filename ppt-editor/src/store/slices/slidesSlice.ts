import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FabricCanvasSerialized = unknown;

export interface Slide {
  id: string;
  name: string;
  canvas: FabricCanvasSerialized | null;
}

export interface SlidesState {
  slides: Slide[];
  activeSlideIndex: number;
}

const generateId = () => {
  const maybeCrypto = (globalThis as unknown as { crypto?: { randomUUID?: () => string } }).crypto;
  if (maybeCrypto?.randomUUID) return maybeCrypto.randomUUID();
  return `id_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
};

const createEmptySlide = (index: number): Slide => ({
  id: generateId(),
  name: `Slide ${index + 1}`,
  canvas: null,
});

const initialState: SlidesState = {
  slides: [createEmptySlide(0)],
  activeSlideIndex: 0,
};

const slidesSlice = createSlice({
  name: "slides",
  initialState,
  reducers: {
    addSlide(state) {
      const newIndex = state.slides.length;
      state.slides.push(createEmptySlide(newIndex));
      state.activeSlideIndex = newIndex;
    },
    deleteSlide(state, action: PayloadAction<number | undefined>) {
      const index = action.payload ?? state.activeSlideIndex;
      if (state.slides.length <= 1) return; // keep at least one slide
      if (index < 0 || index >= state.slides.length) return;
      state.slides.splice(index, 1);
      if (state.activeSlideIndex >= state.slides.length) {
        state.activeSlideIndex = state.slides.length - 1;
      }
      // Renumber names for clarity
      state.slides.forEach((s, i) => (s.name = `Slide ${i + 1}`));
    },
    setActiveSlide(state, action: PayloadAction<number>) {
      const index = action.payload;
      if (index < 0 || index >= state.slides.length) return;
      state.activeSlideIndex = index;
    },
    updateActiveSlideCanvas(state, action: PayloadAction<FabricCanvasSerialized | null>) {
      const index = state.activeSlideIndex;
      const slide = state.slides[index];
      if (!slide) return;
      slide.canvas = action.payload;
    },
    replaceAllSlides(state, action: PayloadAction<Slide[]>) {
      state.slides = action.payload.length > 0 ? action.payload : [createEmptySlide(0)];
      state.activeSlideIndex = 0;
    },
  },
});

export const { addSlide, deleteSlide, setActiveSlide, updateActiveSlideCanvas, replaceAllSlides } =
  slidesSlice.actions;

export default slidesSlice.reducer;


