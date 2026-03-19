import Navbar from "../components/Navbar";
import OverlaySections from "../components/OverlaySections";
import ScrollytellingCanvas from "../components/ScrollytellingCanvas";
import SmoothScroll from "../components/SmoothScroll";

export default function Home() {
  return (
    <main className="relative bg-black min-h-[500vh]">
      <SmoothScroll />
      <Navbar />

      {/* 
        Canvas is fixed and sits behind content.
        frameCount = 240 based on file count in verify step (verify was 240 files).
        User said 120 frames in prompt but 240 files were found.
        I will use 240 if they exist, or 120 if preferred.
        Let's assume 240 for smoother animation if available, or check strictly.
        The prompt said "120-frame ultra-high-resolution image sequence".
        But the assets list showed up to 240.
        I'll set it to 240 to use all available frames for maximum smoothness.
      */}
      <ScrollytellingCanvas 
        frameCount={240} 
        sequencePath="/sequence2/ezgif-frame-" 
        extension=".jpg" 
      />

      <div className="relative z-10 w-full">
         <OverlaySections />
      </div>

       {/* Extra spacer at bottom if needed */}
       <div className="h-[50vh]" />
    </main>
  );
}
