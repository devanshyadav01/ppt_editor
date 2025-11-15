"use client";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { Tool, setTool } from "@/store/slices/uiSlice";
import clsx from "classnames";
import PresentationMode from "./PresentationMode";

const tools: { key: Tool; label: string; icon: string; description: string }[] = [
  { key: "select", label: "Select", icon: "👆", description: "Select and move objects" },
  { key: "text", label: "Text", icon: "T", description: "Add text to slide" },
  { key: "rect", label: "Rectangle", icon: "⬜", description: "Add rectangle shape" },
  { key: "circle", label: "Circle", icon: "⭕", description: "Add circle shape" },
  { key: "line", label: "Line", icon: "➖", description: "Add straight line" },
  { key: "image", label: "Image", icon: "🖼️", description: "Add image from URL" },
];

export function Toolbar() {
  const dispatch = useDispatch();
  const selectedTool = useSelector((s: RootState) => s.ui.selectedTool);

  console.log("Toolbar render - selectedTool:", selectedTool); // Debug log

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      // Set tool to image and trigger image placement
      dispatch(setTool("image"));
      // Store the image URL temporarily
      (window as any).tempImageUrl = url;
    }
  };

  const handleToolSelect = (tool: Tool) => {
    console.log("Toolbar: Tool selected:", tool); // Debug log
    dispatch(setTool(tool));
    console.log("Toolbar: Tool dispatched, new state should be:", tool); // Debug log
  };

  const handleUndo = () => {
    // TODO: Implement undo functionality
    console.log("Undo clicked");
  };

  const handleRedo = () => {
    // TODO: Implement redo functionality
    console.log("Redo clicked");
  };

  const handleClearCanvas = () => {
    if (confirm("Are you sure you want to clear the current slide?")) {
      // TODO: Implement clear canvas functionality
      console.log("Clear canvas clicked");
    }
  };

  // Test function to verify Redux is working
  const testRedux = () => {
    console.log("Testing Redux connection...");
    dispatch(setTool("rect"));
    setTimeout(() => {
      console.log("Current tool after dispatch:", selectedTool);
    }, 100);
  };

  return (
    <div className="flex items-center gap-2 p-3 border-b border-gray-200 bg-white sticky top-0 z-10 shadow-sm">
      {/* Test Redux Button */}
      <button
        onClick={testRedux}
        className="px-3 py-2 rounded-lg border-2 border-red-300 bg-red-50 text-red-700 hover:bg-red-100 transition-all duration-200"
        title="Test Redux connection"
      >
        🔧 Test
      </button>

      {/* Tool Selection */}
      <div className="flex items-center gap-1">
        {tools.map((t) => (
          <button
            key={t.key}
            className={clsx(
              "px-4 py-2 rounded-lg border-2 transition-all duration-200 flex items-center gap-2 min-w-[80px] justify-center group relative",
              selectedTool === t.key
                ? "border-blue-600 bg-blue-600 text-white shadow-md"
                : "border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700"
            )}
            onClick={() => handleToolSelect(t.key)}
            title={t.description}
          >
            <span className="text-lg">{t.icon}</span>
            <span className="font-medium">{t.label}</span>
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-gray-800 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity duration-200 pointer-events-none whitespace-nowrap z-20">
              {t.description}
              <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-4 border-r-4 border-t-4 border-transparent border-t-gray-800"></div>
            </div>
          </button>
        ))}
      </div>
      
      {/* Divider */}
      <div className="w-px h-8 bg-gray-300 mx-2"></div>
      
      {/* Action Buttons */}
      <div className="flex items-center gap-2">
        <button
          onClick={handleUndo}
          className="px-3 py-2 rounded-lg border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-all duration-200 flex items-center gap-2"
          title="Undo (Ctrl+Z)"
        >
          <span className="text-lg">↶</span>
          <span className="font-medium">Undo</span>
        </button>
        
        <button
          onClick={handleRedo}
          className="px-3 py-2 rounded-lg border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-all duration-200 flex items-center gap-2"
          title="Redo (Ctrl+Y)"
        >
          <span className="text-lg">↷</span>
          <span className="font-medium">Redo</span>
        </button>
        
        <button
          onClick={handleClearCanvas}
          className="px-3 py-2 rounded-lg border-2 border-red-300 bg-white hover:bg-red-50 hover:border-red-400 text-red-700 transition-all duration-200 flex items-center gap-2"
          title="Clear current slide"
        >
          <span className="text-lg">🗑️</span>
          <span className="font-medium">Clear</span>
        </button>
      </div>
      
      {/* Divider */}
      <div className="w-px h-8 bg-gray-300 mx-2"></div>
      
      {/* Image upload input */}
      <div className="flex items-center gap-2">
        <label className="px-4 py-2 rounded-lg border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 cursor-pointer transition-all duration-200 flex items-center gap-2">
          <span className="text-lg">📁</span>
          <span className="font-medium">Upload Image</span>
          <input
            type="file"
            accept="image/*"
            className="hidden"
            onChange={handleImageUpload}
          />
        </label>
        
        <button
          onClick={() => dispatch(setTool("image"))}
          className="px-3 py-2 rounded-lg border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-all duration-200 flex items-center gap-2"
          title="Add image from URL"
        >
          <span className="text-lg">🔗</span>
          <span className="font-medium">URL</span>
        </button>
      </div>
      
      {/* Divider */}
      <div className="w-px h-8 bg-gray-300 mx-2"></div>
      
      {/* Presentation Mode */}
      <div className="flex items-center gap-2">
        <PresentationMode />
      </div>
      
      {/* Help */}
      <div className="ml-auto">
        <button
          className="px-3 py-2 rounded-lg border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 text-gray-700 transition-all duration-200 flex items-center gap-2"
          title="Keyboard shortcuts and help"
          onClick={() => alert(`Keyboard Shortcuts:
• Delete/Backspace: Delete selected object
• Ctrl+C: Copy selected object
• Ctrl+V: Paste copied object
• Click on canvas: Add selected tool object
• Drag: Move objects
• Click and drag: Select multiple objects
• F11: Enter presentation mode
• Arrow keys: Navigate slides in presentation mode
• Space: Next slide in presentation mode
• ESC: Exit presentation mode`)}
        >
          <span className="text-lg">❓</span>
          <span className="font-medium">Help</span>
        </button>
      </div>
    </div>
  );
}

export default Toolbar;


