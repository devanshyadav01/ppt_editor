"use client";
import { useEffect, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { updateActiveSlideCanvas } from "@/store/slices/slidesSlice";
import { setTool } from "@/store/slices/uiSlice";

export default function CanvasEditor() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const fabricRef = useRef<any>(null);
  const dispatch = useDispatch();
  const { slides, activeSlideIndex } = useSelector((s: RootState) => s.slides);
  const selectedTool = useSelector((s: RootState) => s.ui.selectedTool);
  const [isCanvasReady, setIsCanvasReady] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Initialize Fabric.js
  useEffect(() => {
    const initCanvas = async () => {
      try {
        console.log("Starting canvas initialization...");
        setIsLoading(true);
        setError(null);
        
        // Set a timeout to prevent infinite loading
        const timeoutId = setTimeout(() => {
          console.error("Canvas initialization timeout");
          setError("Canvas initialization timed out. Please refresh the page.");
          setIsLoading(false);
        }, 10000); // 10 seconds timeout
        
        // Import Fabric.js
        console.log("Importing Fabric.js...");
        let fabric;
        try {
          const fabricModule = await import('fabric');
          fabric = fabricModule.fabric;
          console.log("Fabric.js imported successfully:", fabric);
        } catch (importError) {
          console.error("Failed to import Fabric.js:", importError);
          throw new Error("Failed to import Fabric.js library");
        }
        
        if (!fabric) {
          throw new Error("Fabric.js library not available");
        }
        
        if (!canvasRef.current) {
          clearTimeout(timeoutId);
          throw new Error("Canvas element not found");
        }
        
        console.log("Canvas element found, creating Fabric canvas...");
        
        // Create new canvas
        const canvas = new fabric.Canvas(canvasRef.current, {
          backgroundColor: "#ffffff",
          selection: true,
          preserveObjectStacking: true,
          width: 960,
          height: 540,
        });
        
        console.log("Fabric canvas created successfully");
        
        // Clear timeout since we succeeded
        clearTimeout(timeoutId);
        
        fabricRef.current = canvas;
        (window as any).fabricCanvas = canvas;
        
        console.log("Canvas initialized successfully");
        setIsCanvasReady(true);
        setIsLoading(false);
        
        // Set up event handlers
        const handleModified = () => {
          try {
            dispatch(updateActiveSlideCanvas(canvas.toJSON()));
          } catch (error) {
            console.error("Failed to update slide canvas:", error);
          }
        };
        
        canvas.on("object:modified", handleModified);
        canvas.on("object:added", handleModified);
        canvas.on("object:removed", handleModified);
        
        // Drawing variables
        let isDrawing = false;
        let startPoint = { x: 0, y: 0 };
        let currentObject: any = null;
        
        // Set up drawing tool handler with click-and-drag
        canvas.on("mouse:down", (e: any) => {
          if (selectedTool === "select") return;
          
          const pointer = canvas.getPointer(e.e);
          startPoint = { x: pointer.x, y: pointer.y };
          isDrawing = true;
          
          console.log("Drawing started with tool:", selectedTool, "at:", startPoint);
          
          try {
            if (selectedTool === "text") {
              // Text tool - just click to place
              const text = new fabric.IText("Text", {
                left: pointer.x,
                top: pointer.y,
                fontSize: 24,
                fill: "#000000"
              });
              canvas.add(text);
              canvas.setActiveObject(text);
              text.enterEditing();
              console.log("Text added");
            } else if (selectedTool === "rect") {
              // Rectangle tool - start with a small rect that will be resized
              currentObject = new fabric.Rect({
                left: pointer.x,
                top: pointer.y,
                width: 1,
                height: 1,
                fill: "#e5e7eb",
                stroke: "#374151",
                strokeWidth: 2
              });
              canvas.add(currentObject);
              canvas.renderAll();
            } else if (selectedTool === "circle") {
              // Circle tool - start with a small circle that will be resized
              currentObject = new fabric.Circle({
                left: pointer.x,
                top: pointer.y,
                radius: 1,
                fill: "#fde68a",
                stroke: "#d97706",
                strokeWidth: 2
              });
              canvas.add(currentObject);
              canvas.renderAll();
            } else if (selectedTool === "line") {
              // Line tool - start with a point that will be extended
              currentObject = new fabric.Line([pointer.x, pointer.y, pointer.x, pointer.y], {
                stroke: "#000000",
                strokeWidth: 3
              });
              canvas.add(currentObject);
              canvas.renderAll();
            } else if (selectedTool === "image") {
              let imageUrl = (window as any).tempImageUrl;
              if (!imageUrl) {
                const promptResult = prompt("Enter image URL:");
                imageUrl = promptResult || undefined;
              }
              if (imageUrl) {
                fabric.Image.fromURL(imageUrl, (img: any) => {
                  img.set({
                    left: pointer.x,
                    top: pointer.y,
                    scaleX: 0.5,
                    scaleY: 0.5
                  });
                  canvas.add(img);
                  canvas.renderAll();
                });
                (window as any).tempImageUrl = undefined;
              }
            }
          } catch (error) {
            console.error("Failed to start drawing:", error);
          }
        });
        
        // Handle mouse movement during drawing
        canvas.on("mouse:move", (e: any) => {
          if (!isDrawing || !currentObject || selectedTool === "select" || selectedTool === "text") return;
          
          const pointer = canvas.getPointer(e.e);
          
          try {
            if (selectedTool === "rect") {
              // Update rectangle size based on drag
              const width = Math.abs(pointer.x - startPoint.x);
              const height = Math.abs(pointer.y - startPoint.y);
              const left = Math.min(pointer.x, startPoint.x);
              const top = Math.min(pointer.y, startPoint.y);
              
              currentObject.set({
                left: left,
                top: top,
                width: width,
                height: height
              });
            } else if (selectedTool === "circle") {
              // Update circle radius based on drag
              const radius = Math.sqrt(
                Math.pow(pointer.x - startPoint.x, 2) + 
                Math.pow(pointer.y - startPoint.y, 2)
              ) / 2;
              
              currentObject.set({
                left: startPoint.x - radius,
                top: startPoint.y - radius,
                radius: radius
              });
            } else if (selectedTool === "line") {
              // Update line end point
              currentObject.set({
                x2: pointer.x,
                y2: pointer.y
              });
            }
            
            canvas.renderAll();
          } catch (error) {
            console.error("Failed to update drawing:", error);
          }
        });
        
        // Handle mouse release to finish drawing
        canvas.on("mouse:up", (e: any) => {
          if (!isDrawing || !currentObject) return;
          
          isDrawing = false;
          currentObject = null;
          console.log("Drawing completed");
        });
        
        console.log("Event handlers set up successfully");
        
        return () => {
          try {
            canvas.dispose();
            (window as any).fabricCanvas = null;
          } catch (error) {
            console.error("Error disposing canvas:", error);
          }
          fabricRef.current = null;
          setIsCanvasReady(false);
        };
      } catch (error) {
        console.error("Failed to initialize canvas:", error);
        setError(`Failed to load canvas editor: ${error instanceof Error ? error.message : 'Unknown error'}`);
        setIsLoading(false);
        setIsCanvasReady(false);
      }
    };

    console.log("Starting canvas initialization...");
    initCanvas();
  }, [dispatch]);

  // Load slide content when slide changes
  useEffect(() => {
    if (!isCanvasReady || !fabricRef.current) return;
    
    const canvas = fabricRef.current;
    canvas.clear();
    canvas.backgroundColor = "#ffffff";
    
    const active = slides[activeSlideIndex];
    if (active?.canvas) {
      try {
        canvas.loadFromJSON(active.canvas, () => {
          canvas.renderAll();
        });
      } catch (error) {
        console.error("Failed to load slide content:", error);
        canvas.renderAll();
      }
    } else {
      canvas.renderAll();
    }
  }, [slides, activeSlideIndex, isCanvasReady]);

  // Monitor selectedTool changes
  useEffect(() => {
    console.log("Selected tool changed to:", selectedTool);
  }, [selectedTool]);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isCanvasReady || !fabricRef.current) return;
      
      const canvas = fabricRef.current;
      
      if (e.key === 'Delete' || e.key === 'Backspace') {
        const activeObject = canvas.getActiveObject();
        if (activeObject) {
          canvas.remove(activeObject);
          canvas.renderAll();
        }
      }
    };
    
    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isCanvasReady]);

  // Test functions
  const testAddRect = () => {
    if (!fabricRef.current) return;
    const canvas = fabricRef.current;
    const rect = new (window as any).fabric.Rect({
      left: 100,
      top: 100,
      width: 160,
      height: 90,
      fill: "#e5e7eb",
      stroke: "#374151",
      strokeWidth: 2
    });
    canvas.add(rect);
    canvas.renderAll();
    console.log("Test rectangle added");
  };

  const testAddCircle = () => {
    if (!fabricRef.current) return;
    const canvas = fabricRef.current;
    const circle = new (window as any).fabric.Circle({
      left: 200,
      top: 200,
      radius: 50,
      fill: "#fde68a",
      stroke: "#d97706",
      strokeWidth: 2
    });
    canvas.add(circle);
    canvas.renderAll();
    console.log("Test circle added");
  };

  if (error) {
    return (
      <div className="flex-1 flex items-center justify-center bg-gray-50 p-4">
        <div className="text-center">
          <div className="text-red-600 text-lg mb-2">⚠️ Error</div>
          <div className="text-gray-600 mb-4">{error}</div>
          <button 
            onClick={() => window.location.reload()} 
            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Refresh Page
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 flex items-center justify-center bg-gray-50 p-4 overflow-auto">
      <div className="shadow-lg border-2 border-gray-300 bg-white rounded-lg relative" style={{ width: 960, height: 540 }}>
        <canvas ref={canvasRef} />
        
        {isLoading && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
            <div className="text-center">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
              <div className="text-gray-600 mb-4">Loading canvas...</div>
              <button 
                onClick={() => window.location.reload()} 
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Refresh if stuck
              </button>
            </div>
          </div>
        )}
        
        {!isLoading && !isCanvasReady && (
          <div className="absolute inset-0 flex items-center justify-center bg-gray-100 rounded-lg">
            <div className="text-gray-600">Canvas not ready</div>
          </div>
        )}
        
        {/* Test buttons */}
        {isCanvasReady && (
          <div className="absolute top-2 right-2 flex gap-2">
            <button 
              onClick={testAddRect}
              className="px-3 py-1 bg-blue-500 text-white text-xs rounded hover:bg-blue-600"
            >
              Test Rect
            </button>
            <button 
              onClick={testAddCircle}
              className="px-3 py-1 bg-green-500 text-white text-xs rounded hover:bg-green-600"
            >
              Test Circle
            </button>
          </div>
        )}
        
        {/* Status info */}
        {isCanvasReady && (
          <div className="absolute top-2 left-2 text-xs text-gray-500 bg-white bg-opacity-80 px-2 py-1 rounded">
            Tool: {selectedTool} | Objects: {fabricRef.current?.getObjects().length || 0}
          </div>
        )}
        
        {/* Instructions */}
        {isCanvasReady && (
          <div className="absolute bottom-2 left-2 text-xs text-gray-500 bg-white bg-opacity-80 px-2 py-1 rounded">
            <div><strong>Drawing Tools:</strong></div>
            <div>• Rectangle/Circle/Line: Click and drag to define size</div>
            <div>• Text: Click to place, then type</div>
            <div>• Select tool: Click and drag to select objects</div>
          </div>
        )}
      </div>
    </div>
  );
}


