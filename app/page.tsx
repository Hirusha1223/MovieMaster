import HeroBanner from "@/components/Landing/Hero-banner";
import MainNave from "@/components/shared/Main-Navigat";

import Image from "next/image";

export default function Home() {
  return (
      <div className="min-h-screen flex flex-col">
  {/* Header Component */}
  <MainNave />
  <main className="min-h-screen text-black p-4">
    <HeroBanner />
  </main>
 
</div>
    
  );
}
