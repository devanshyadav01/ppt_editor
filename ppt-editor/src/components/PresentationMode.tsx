"use client";
import { useState, useEffect } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

export default function PresentationMode() {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);
  const { slides } = useSelector((s: RootState) => s.slides);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isFullscreen) return;
      
      switch (e.key) {
        case 'ArrowRight':
        case ' ':
          e.preventDefault();
          setCurrentSlideIndex(prev => Math.min(prev + 1, slides.length - 1));
          break;
        case 'ArrowLeft':
          e.preventDefault();
          setCurrentSlideIndex(prev => Math.max(prev - 1, 0));
          break;
        case 'Escape':
          e.preventDefault();
          exitFullscreen();
          break;
        case 'Home':
          e.preventDefault();
          setCurrentSlideIndex(0);
          break;
        case 'End':
          e.preventDefault();
          setCurrentSlideIndex(slides.length - 1);
          break;
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isFullscreen, slides.length]);

  const enterFullscreen = () => {
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
    setIsFullscreen(true);
  };

  const exitFullscreen = () => {
    if (document.exitFullscreen) {
      document.exitFullscreen();
    }
    setIsFullscreen(false);
  };

  const renderSlide = (slide: any) => {
    if (!slide.canvas) {
      return (
        <div className="flex items-center justify-center h-full">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-300 mb-4">{slide.name}</h1>
            <p className="text-xl text-gray-400">Empty slide</p>
          </div>
        </div>
      );
    }

    try {
      const canvasData = slide.canvas as any;
      if (canvasData.objects && canvasData.objects.length > 0) {
        return (
          <div className="h-full flex flex-col">
            <div className="p-8">
              <h1 className="text-3xl font-bold text-gray-800 mb-6">{slide.name}</h1>
              <div className="space-y-4">
                {canvasData.objects.map((obj: any, index: number) => (
                  <div key={index} className="p-4 bg-gray-50 rounded-lg">
                    <div className="font-medium text-gray-700">
                      {obj.type === 'i-text' ? 'Text' : 
                       obj.type === 'rect' ? 'Rectangle' :
                       obj.type === 'circle' ? 'Circle' :
                       obj.type === 'line' ? 'Line' :
                       obj.type === 'image' ? 'Image' : 'Object'}
                    </div>
                    {obj.type === 'i-text' && obj.text && (
                      <div className="text-lg text-gray-600 mt-2">{obj.text}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        );
      }
    } catch (error) {
      console.error("Error rendering slide:", error);
    }

    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-4xl font-bold text-gray-300 mb-4">{slide.name}</h1>
          <p className="text-xl text-gray-400">Slide content</p>
        </div>
      </div>
    );
  };

  if (!isFullscreen) {
    return (
      <button
        onClick={enterFullscreen}
        className="px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors flex items-center gap-2"
        title="Enter presentation mode (F11)"
      >
        <span className="text-lg">🎬</span>
        <span className="font-medium">Present</span>
      </button>
    );
  }

  return (
    <div className="fixed inset-0 bg-black z-50">
      {/* Slide Content */}
      <div className="h-full bg-white">
        {slides[currentSlideIndex] && renderSlide(slides[currentSlideIndex])}
      </div>

      {/* Navigation Controls */}
      <div className="absolute bottom-4 left-1/2 transform -translate-x-1/2 flex items-center gap-4 bg-black bg-opacity-50 text-white px-6 py-3 rounded-full">
        <button
          onClick={() => setCurrentSlideIndex(prev => Math.max(prev - 1, 0))}
          disabled={currentSlideIndex === 0}
          className="px-3 py-1 rounded bg-white bg-opacity-20 hover:bg-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          ← Previous
        </button>
        
        <span className="px-4 py-1 bg-white bg-opacity-20 rounded">
          {currentSlideIndex + 1} / {slides.length}
        </span>
        
        <button
          onClick={() => setCurrentSlideIndex(prev => Math.min(prev + 1, slides.length - 1))}
          disabled={currentSlideIndex === slides.length - 1}
          className="px-3 py-1 rounded bg-white bg-opacity-20 hover:bg-opacity-30 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
        >
          Next →
        </button>
      </div>

      {/* Exit Button */}
      <button
        onClick={exitFullscreen}
        className="absolute top-4 right-4 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
      >
        Exit (ESC)
      </button>

      {/* Help Text */}
      <div className="absolute top-4 left-4 text-white text-sm bg-black bg-opacity-50 px-3 py-2 rounded">
        <div>← → or Space: Navigate</div>
        <div>Home/End: First/Last</div>
        <div>ESC: Exit</div>
      </div>
    </div>
  );
}
