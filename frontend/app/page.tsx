import Features from "@/components/Features";
import Landing from "@/components/Landing";
import LatestNewsCarousel from "@/components/LatestNewsCarousel";

export default function Page() {
  return (
    <div className="max-w-full flex flex-col justify-between items-center overflow-x-hidden">
      <Landing/>
      <LatestNewsCarousel/>
      <Features/>
    </div>
  );
}

