import { siteConfig } from "@/config/site";
import Image from "next/image";

export default function HowItWorksPage() {
  return (
    <div className="flex flex-col max-w-3xl mx-auto w-full">
      <section className="space-y-6 pt-[16vh] 2xl:pt-48">
        <div className="flex flex-col items-center gap-y-3">
          <Image
            src="/logo.svg"
            alt={`${siteConfig.name} logo`}
            width={60}
            height={60}
            className="hidden md:block"
          />
          <h1 className="text-xl md:text-5xl font-bold text-center">Gallery</h1>
        </div>

        <p className="text-lg md:text-xl text-muted-foreground text-center">
          Some creations using Promty
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="">1</div>
          <div className="">1</div>
          <div className="">1</div>
        </div>
      </section>
    </div>
  );
}
