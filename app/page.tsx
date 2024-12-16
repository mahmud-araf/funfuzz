
import Features from "@/components/Features";
import Landing from "@/components/Landing";

export default function Page() {
  return (
    <div className="max-w-full flex flex-col justify-between items-center overflow-x-hidden">
      <Landing/>
      <Features/>
    </div>
  );
}

