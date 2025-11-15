"use client";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { addSlide, deleteSlide, setActiveSlide } from "@/store/slices/slidesSlice";
import { useState } from "react";

export function SlideThumbnails() {
  const dispatch = useDispatch();
  const { slides, activeSlideIndex } = useSelector((s: RootState) => s.slides);
  const [draggedIndex, setDraggedIndex] = useState<number | null>(null);

  const handleAddSlide = () => {
    dispatch(addSlide());
  };

  const handleDeleteSlide = (index?: number) => {
    const targetIndex = index ?? activeSlideIndex;
    if (slides.length <= 1) return; // keep at least one slide
    if (targetIndex < 0 || targetIndex >= slides.length) return;
    
    if (confirm(`Are you sure you want to delete "${slides[targetIndex].name}"?`)) {
      dispatch(deleteSlide(targetIndex));
    }
  };

  const handleSlideSelect = (index: number) => {
    dispatch(setActiveSlide(index));
  };

  const handleDragStart = (e: React.DragEvent, index: number) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.dataTransfer.setData('text/html', index.toString());
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = (e: React.DragEvent, dropIndex: number) => {
    e.preventDefault();
    if (draggedIndex === null || draggedIndex === dropIndex) return;
    
    // TODO: Implement slide reordering
    console.log(`Move slide from ${draggedIndex} to ${dropIndex}`);
    setDraggedIndex(null);
  };

  const handleDragEnd = () => {
    setDraggedIndex(null);
  };

  const getSlidePreview = (slide: any) => {
    if (!slide.canvas) return "Empty slide";
    
    try {
      const canvasData = slide.canvas as any;
      if (canvasData.objects && canvasData.objects.length > 0) {
        const objectTypes = canvasData.objects.map((obj: any) => obj.type).slice(0, 3);
        return `${objectTypes.length} object${objectTypes.length !== 1 ? 's' : ''}: ${objectTypes.join(', ')}`;
      }
      return "Has content";
    } catch (error) {
      return "Has content";
    }
  };

  const getSlideIcon = (slide: any) => {
    if (!slide.canvas) return "📄";
    
    try {
      const canvasData = slide.canvas as any;
      if (canvasData.objects && canvasData.objects.length > 0) {
        const hasText = canvasData.objects.some((obj: any) => obj.type === 'i-text');
        const hasShapes = canvasData.objects.some((obj: any) => ['rect', 'circle', 'line'].includes(obj.type));
        const hasImages = canvasData.objects.some((obj: any) => obj.type === 'image');
        
        if (hasImages) return "🖼️";
        if (hasText) return "📝";
        if (hasShapes) return "🔷";
        return "📊";
      }
    } catch (error) {
      // Fallback
    }
    return "📄";
  };

  return (
    <aside className="w-64 border-r border-gray-200 bg-white flex flex-col shadow-sm">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h2 className="text-lg font-semibold text-gray-800 mb-3">Slides</h2>
        <div className="flex gap-2">
          <button
            className="flex-1 px-3 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center gap-2"
            onClick={handleAddSlide}
            title="Add new slide"
          >
            <span className="text-lg">+</span>
            <span className="font-medium">Add Slide</span>
          </button>
          <button
            className="px-3 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            onClick={() => handleDeleteSlide()}
            disabled={slides.length <= 1}
            title={slides.length <= 1 ? "Cannot delete the last slide" : "Delete current slide"}
          >
            <span className="text-lg">🗑️</span>
          </button>
        </div>
      </div>
      
      <div className="flex-1 overflow-auto p-4 space-y-3">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            draggable
            onDragStart={(e) => handleDragStart(e, index)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, index)}
            onDragEnd={handleDragEnd}
            className={`relative transition-all duration-200 ${
              draggedIndex === index ? 'opacity-50' : ''
            }`}
          >
            <button
              className={`w-full text-left border-2 rounded-lg p-3 transition-all duration-200 ${
                index === activeSlideIndex 
                  ? "border-blue-600 bg-blue-50 shadow-md" 
                  : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
              }`}
              onClick={() => handleSlideSelect(index)}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className="text-lg">{getSlideIcon(slide)}</span>
                  <span className="font-medium text-gray-800">{slide.name}</span>
                </div>
                <span className="text-sm text-gray-500">#{index + 1}</span>
              </div>
              <div className="text-xs text-gray-500 mb-2">
                {getSlidePreview(slide)}
              </div>
              
              {/* Mini preview placeholder */}
              <div className="w-full h-16 bg-gray-100 rounded border border-gray-200 flex items-center justify-center">
                <span className="text-xs text-gray-400">
                  {slide.canvas ? "Slide Preview" : "Empty"}
                </span>
              </div>
            </button>
            
            {/* Delete button for each slide */}
            {slides.length > 1 && (
              <button
                className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 text-white rounded-full flex items-center justify-center text-xs hover:bg-red-600 transition-colors opacity-0 group-hover:opacity-100"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDeleteSlide(index);
                }}
                title={`Delete ${slide.name}`}
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>
      
      <div className="p-4 border-t border-gray-200 bg-gray-50">
        <div className="text-sm text-gray-600 text-center mb-2">
          {slides.length} slide{slides.length !== 1 ? 's' : ''}
        </div>
        <div className="text-xs text-gray-500 text-center">
          Drag slides to reorder • Click to edit
        </div>
      </div>
    </aside>
  );
}

export default SlideThumbnails;


