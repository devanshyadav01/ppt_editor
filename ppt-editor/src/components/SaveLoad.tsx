"use client";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "@/store";
import { replaceAllSlides } from "@/store/slices/slidesSlice";
import { useState } from "react";

export default function SaveLoad() {
  const slides = useSelector((s: RootState) => s.slides.slides);
  const dispatch = useDispatch();
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'error' } | null>(null);
  const [isExporting, setIsExporting] = useState(false);

  const showNotification = (message: string, type: 'success' | 'error') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleSave = async (): Promise<void> => {
    const dataStr = JSON.stringify({ slides }, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    
    try {
      // Try modern File System Access API first
      if ('showSaveFilePicker' in window) {
        try {
          const handle = await (window as any).showSaveFilePicker({
            suggestedName: "presentation.json",
            types: [{ description: "JSON", accept: { "application/json": [".json"] } }],
          });
          const writable = await handle.createWritable();
          await writable.write(blob);
          await writable.close();
          showNotification("Presentation saved successfully!", "success");
          return;
        } catch (error: any) {
          // If user aborts or API fails, fall back to download method
          if (error.name === 'AbortError') {
            console.log("Save operation was cancelled by user");
            return;
          }
          console.warn("File System Access API failed, falling back to download:", error);
        }
      }
      
      // Fallback to traditional download method
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "presentation.json";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      showNotification("Presentation saved successfully!", "success");
      
    } catch (e) {
      console.error("Failed to save file:", e);
      showNotification("Failed to save file. Please try again.", "error");
    }
  };

  const handleExportHTML = async (): Promise<void> => {
    setIsExporting(true);
    try {
      // Create a simple HTML presentation
      let htmlContent = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Presentation Export</title>
    <style>
        body { margin: 0; padding: 20px; font-family: Arial, sans-serif; background: #f0f0f0; }
        .slide { background: white; margin: 20px auto; padding: 40px; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); max-width: 800px; min-height: 400px; }
        .slide-number { text-align: right; color: #666; font-size: 14px; margin-bottom: 20px; }
        .slide-title { font-size: 24px; font-weight: bold; margin-bottom: 20px; color: #333; }
        .slide-content { color: #555; line-height: 1.6; }
        .object-info { background: #f8f9fa; padding: 10px; border-radius: 4px; margin: 10px 0; border-left: 4px solid #007bff; }
    </style>
</head>
<body>
    <h1 style="text-align: center; color: #333; margin-bottom: 40px;">Presentation Export</h1>`;

      slides.forEach((slide, index) => {
        htmlContent += `
    <div class="slide">
        <div class="slide-number">Slide ${index + 1}</div>
        <div class="slide-title">${slide.name}</div>
        <div class="slide-content">`;
        
        if (slide.canvas) {
          try {
            const canvasData = slide.canvas as any;
            if (canvasData.objects && canvasData.objects.length > 0) {
              htmlContent += `<div class="object-info">This slide contains ${canvasData.objects.length} object(s):</div>`;
              canvasData.objects.forEach((obj: any, objIndex: number) => {
                htmlContent += `<div>• ${objIndex + 1}. ${obj.type || 'Unknown object'}</div>`;
              });
            } else {
              htmlContent += `<div class="object-info">This slide has canvas data but no visible objects.</div>`;
            }
          } catch (error) {
            htmlContent += `<div class="object-info">This slide has content but couldn't be parsed.</div>`;
          }
        } else {
          htmlContent += `<div class="object-info">This is an empty slide.</div>`;
        }
        
        htmlContent += `
        </div>
    </div>`;
      });

      htmlContent += `
</body>
</html>`;

      const blob = new Blob([htmlContent], { type: "text/html" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "presentation.html";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      showNotification("HTML export completed successfully!", "success");
    } catch (error) {
      console.error("Failed to export HTML:", error);
      showNotification("Failed to export HTML. Please try again.", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const handleExportMarkdown = async (): Promise<void> => {
    setIsExporting(true);
    try {
      let markdownContent = `# Presentation Export\n\n`;
      
      slides.forEach((slide, index) => {
        markdownContent += `## ${slide.name}\n\n`;
        
        if (slide.canvas) {
          try {
            const canvasData = slide.canvas as any;
            if (canvasData.objects && canvasData.objects.length > 0) {
              markdownContent += `**Objects in this slide:** ${canvasData.objects.length}\n\n`;
              canvasData.objects.forEach((obj: any, objIndex: number) => {
                markdownContent += `- ${objIndex + 1}. ${obj.type || 'Unknown object'}\n`;
              });
            } else {
              markdownContent += `*This slide has canvas data but no visible objects.*\n\n`;
            }
          } catch (error) {
            markdownContent += `*This slide has content but couldn't be parsed.*\n\n`;
          }
        } else {
          markdownContent += `*This is an empty slide.*\n\n`;
        }
        
        markdownContent += `---\n\n`;
      });

      const blob = new Blob([markdownContent], { type: "text/markdown" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "presentation.md";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      showNotification("Markdown export completed successfully!", "success");
    } catch (error) {
      console.error("Failed to export Markdown:", error);
      showNotification("Failed to export Markdown. Please try again.", "error");
    } finally {
      setIsExporting(false);
    }
  };

  const handleLoad = async (file?: File): Promise<void> => {
    try {
      let f = file;
      
      if (!f) {
        // Try modern File System Access API first
        if ('showOpenFilePicker' in window) {
          try {
            const [handle] = await (window as any).showOpenFilePicker({
              types: [{ description: "JSON", accept: { "application/json": [".json"] } }],
              multiple: false,
            });
            f = await handle.getFile();
          } catch (error: any) {
            // If user aborts or API fails, fall back to input method
            if (error.name === 'AbortError') {
              console.log("Load operation was cancelled by user");
              return;
            }
            console.warn("File System Access API failed, falling back to input:", error);
            // Trigger file input manually
            const input = document.createElement('input');
            input.type = 'file';
            input.accept = 'application/json';
            input.onchange = (e) => {
              const target = e.target as HTMLInputElement;
              if (target.files && target.files[0]) {
                handleLoad(target.files[0]);
              }
            };
            input.click();
            return;
          }
        } else {
          // Fallback for browsers without File System Access API
          const input = document.createElement('input');
          input.type = 'file';
          input.accept = 'application/json';
          input.onchange = (e) => {
            const target = e.target as HTMLInputElement;
            if (target.files && target.files[0]) {
              handleLoad(target.files[0]);
            }
          };
          input.click();
          return;
        }
      }
      
      if (!f) return;
      
      const text = await f.text();
      const data = JSON.parse(text);
      
      if (data.slides && Array.isArray(data.slides)) {
        dispatch(replaceAllSlides(data.slides));
        showNotification("Presentation loaded successfully!", "success");
      } else if (Array.isArray(data)) {
        dispatch(replaceAllSlides(data));
        showNotification("Presentation loaded successfully!", "success");
      } else {
        showNotification("Invalid file format. Please select a valid presentation file.", "error");
      }
    } catch (e) {
      console.error("Failed to load file:", e);
      if (e instanceof SyntaxError) {
        showNotification("Invalid JSON file. Please select a valid presentation file.", "error");
      } else {
        showNotification("Failed to load file. Please try again.", "error");
      }
    }
  };

  const handleNewPresentation = () => {
    if (confirm("Are you sure you want to create a new presentation? This will clear all current slides.")) {
      dispatch(replaceAllSlides([]));
      showNotification("New presentation created!", "success");
    }
  };

  return (
    <div className="relative">
      <div className="flex items-center gap-2 p-2 border-b border-gray-200 bg-white">
        {/* File Operations */}
        <div className="flex items-center gap-2 border-r border-gray-200 pr-2">
          <button 
            className="px-3 py-1 rounded bg-emerald-600 text-white hover:bg-emerald-700 transition-colors" 
            onClick={handleSave}
            title="Save your presentation as a JSON file"
          >
            💾 Save JSON
          </button>
          <button 
            className="px-3 py-1 rounded bg-gray-700 text-white hover:bg-gray-800 transition-colors" 
            onClick={() => handleLoad()}
            title="Load a previously saved presentation"
          >
            📂 Load JSON
          </button>
          <button 
            className="px-3 py-1 rounded bg-blue-600 text-white hover:bg-blue-700 transition-colors" 
            onClick={handleNewPresentation}
            title="Create a new presentation"
          >
            🆕 New
          </button>
        </div>

        {/* Export Options */}
        <div className="flex items-center gap-2 border-r border-gray-200 pr-2">
          <button 
            className="px-3 py-1 rounded bg-orange-600 text-white hover:bg-orange-700 transition-colors disabled:opacity-50" 
            onClick={handleExportHTML}
            disabled={isExporting}
            title="Export as HTML file"
          >
            {isExporting ? '⏳' : '🌐'} HTML
          </button>
          <button 
            className="px-3 py-1 rounded bg-purple-600 text-white hover:bg-purple-700 transition-colors disabled:opacity-50" 
            onClick={handleExportMarkdown}
            disabled={isExporting}
            title="Export as Markdown file"
          >
            {isExporting ? '⏳' : '📝'} MD
          </button>
        </div>

        {/* File Input */}
        <div className="flex items-center gap-2">
          <label className="text-sm text-gray-600 flex items-center gap-2">
            <span>Or select file:</span>
            <input
              type="file"
              accept="application/json"
              className="text-xs"
              onChange={(e) => e.target.files && handleLoad(e.target.files[0])}
            />
          </label>
        </div>
      </div>
      
      {/* Notification */}
      {notification && (
        <div className={`absolute top-full left-0 right-0 p-2 text-center text-sm font-medium ${
          notification.type === 'success' 
            ? 'bg-green-100 text-green-800 border border-green-200' 
            : 'bg-red-100 text-red-800 border border-red-200'
        }`}>
          {notification.message}
        </div>
      )}
    </div>
  );
}


