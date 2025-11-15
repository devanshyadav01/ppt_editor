"use client";
import { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import { RootState } from "@/store";

interface ObjectProperties {
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  width?: number;
  height?: number;
  radius?: number;
  text?: string;
}

export default function PropertiesPanel() {
  const [properties, setProperties] = useState<ObjectProperties>({});
  const [isVisible, setIsVisible] = useState(false);
  const { selectedObjectId } = useSelector((s: RootState) => s.ui);

  useEffect(() => {
    // Listen for object selection changes
    const handleObjectSelection = () => {
      const canvas = (window as any).fabricCanvas;
      if (canvas) {
        const activeObject = canvas.getActiveObject();
        if (activeObject) {
          const objProps: ObjectProperties = {};
          
          // Common properties
          if (activeObject.fill) objProps.fill = activeObject.fill;
          if (activeObject.stroke) objProps.stroke = activeObject.stroke;
          if (activeObject.strokeWidth) objProps.strokeWidth = activeObject.strokeWidth;
          
          // Text-specific properties
          if (activeObject.type === 'i-text') {
            if (activeObject.fontSize) objProps.fontSize = activeObject.fontSize;
            if (activeObject.fontFamily) objProps.fontFamily = activeObject.fontFamily;
            if (activeObject.fontWeight) objProps.fontWeight = activeObject.fontWeight;
            if (activeObject.text) objProps.text = activeObject.text;
          }
          
          // Shape-specific properties
          if (activeObject.type === 'rect') {
            if (activeObject.width) objProps.width = activeObject.width;
            if (activeObject.height) objProps.height = activeObject.height;
          }
          
          if (activeObject.type === 'circle') {
            if (activeObject.radius) objProps.radius = activeObject.radius;
          }
          
          setProperties(objProps);
          setIsVisible(true);
        } else {
          setIsVisible(false);
        }
      }
    };

    // Set up event listeners
    const canvas = (window as any).fabricCanvas;
    if (canvas) {
      canvas.on('selection:created', handleObjectSelection);
      canvas.on('selection:updated', handleObjectSelection);
      canvas.on('selection:cleared', () => setIsVisible(false));
    }

    return () => {
      if (canvas) {
        canvas.off('selection:created', handleObjectSelection);
        canvas.off('selection:updated', handleObjectSelection);
        canvas.off('selection:cleared', () => setIsVisible(false));
      }
    };
  }, []);

  const updateProperty = (property: string, value: any) => {
    const canvas = (window as any).fabricCanvas;
    if (canvas) {
      const activeObject = canvas.getActiveObject();
      if (activeObject) {
        activeObject.set(property, value);
        canvas.renderAll();
        
        // Update local state
        setProperties(prev => ({ ...prev, [property]: value }));
      }
    }
  };

  if (!isVisible) {
    return null;
  }

  return (
    <div className="w-64 border-l border-gray-200 bg-white flex flex-col shadow-sm">
      <div className="p-4 border-b border-gray-200 bg-gray-50">
        <h3 className="text-lg font-semibold text-gray-800">Properties</h3>
      </div>
      
      <div className="flex-1 overflow-auto p-4 space-y-4">
        {/* Fill Color */}
        {properties.fill !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Fill Color
            </label>
            <input
              type="color"
              value={properties.fill}
              onChange={(e) => updateProperty('fill', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
            />
          </div>
        )}

        {/* Stroke Color */}
        {properties.stroke !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stroke Color
            </label>
            <input
              type="color"
              value={properties.stroke}
              onChange={(e) => updateProperty('stroke', e.target.value)}
              className="w-full h-10 border border-gray-300 rounded-lg cursor-pointer"
            />
          </div>
        )}

        {/* Stroke Width */}
        {properties.strokeWidth !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Stroke Width: {properties.strokeWidth}
            </label>
            <input
              type="range"
              min="0"
              max="20"
              value={properties.strokeWidth}
              onChange={(e) => updateProperty('strokeWidth', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        )}

        {/* Font Size */}
        {properties.fontSize !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Font Size: {properties.fontSize}
            </label>
            <input
              type="range"
              min="8"
              max="72"
              value={properties.fontSize}
              onChange={(e) => updateProperty('fontSize', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        )}

        {/* Font Family */}
        {properties.fontFamily !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Font Family
            </label>
            <select
              value={properties.fontFamily}
              onChange={(e) => updateProperty('fontFamily', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="Arial">Arial</option>
              <option value="Helvetica">Helvetica</option>
              <option value="Times New Roman">Times New Roman</option>
              <option value="Georgia">Georgia</option>
              <option value="Verdana">Verdana</option>
              <option value="Courier New">Courier New</option>
            </select>
          </div>
        )}

        {/* Font Weight */}
        {properties.fontWeight !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Font Weight
            </label>
            <select
              value={properties.fontWeight}
              onChange={(e) => updateProperty('fontWeight', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg"
            >
              <option value="normal">Normal</option>
              <option value="bold">Bold</option>
              <option value="100">100</option>
              <option value="200">200</option>
              <option value="300">300</option>
              <option value="400">400</option>
              <option value="500">500</option>
              <option value="600">600</option>
              <option value="700">700</option>
              <option value="800">800</option>
              <option value="900">900</option>
            </select>
          </div>
        )}

        {/* Text Content */}
        {properties.text !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Text Content
            </label>
            <textarea
              value={properties.text}
              onChange={(e) => updateProperty('text', e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg resize-none"
              rows={3}
              placeholder="Enter text..."
            />
          </div>
        )}

        {/* Width */}
        {properties.width !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Width: {properties.width}
            </label>
            <input
              type="range"
              min="10"
              max="400"
              value={properties.width}
              onChange={(e) => updateProperty('width', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        )}

        {/* Height */}
        {properties.height !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Height: {properties.height}
            </label>
            <input
              type="range"
              min="10"
              max="400"
              value={properties.height}
              onChange={(e) => updateProperty('height', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        )}

        {/* Radius */}
        {properties.radius !== undefined && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Radius: {properties.radius}
            </label>
            <input
              type="range"
              min="5"
              max="200"
              value={properties.radius}
              onChange={(e) => updateProperty('radius', parseInt(e.target.value))}
              className="w-full"
            />
          </div>
        )}
      </div>
    </div>
  );
}
