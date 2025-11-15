import Toolbar from "@/components/Toolbar";
import SlideThumbnails from "@/components/SlideThumbnails";
import CanvasEditor from "@/components/CanvasEditor";
import SaveLoad from "@/components/SaveLoad";
import PropertiesPanel from "@/components/PropertiesPanel";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Toolbar />
      <SaveLoad />
      <div className="flex flex-1">
        <SlideThumbnails />
        <CanvasEditor />
        <PropertiesPanel />
      </div>
    </div>
  );
}
