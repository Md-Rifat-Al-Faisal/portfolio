import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";
import CursorFollower from "@/components/CursorFollower";

export const metadata: Metadata = {
  title: "All Projects | Md. Rifat Al Faisal",
  description:
    "Explore the complete project portfolio of Md. Rifat Al Faisal — full-stack marketplaces, civic web platforms, construction tools, and AI desktop applications.",
};

export default function AllProjectsPage() {
  return (
    <main className="relative min-h-screen overflow-x-hidden flex flex-col justify-between">
      <CursorFollower />
      <Navbar />
      <div className="flex-1">
        <Projects showAll />
      </div>
      <Footer />
    </main>
  );
}
