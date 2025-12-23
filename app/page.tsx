import StoryBar from "@/components/StoryBar";
import PostGrid from "@/components/PostGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-black text-white">
      <StoryBar />
      <PostGrid />
    </main>
  );
}
