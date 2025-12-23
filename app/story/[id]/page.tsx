import StoryViewer from "@/components/StoryViewer";
import { stories } from "@/data/stories";

type PageProps = {
  params: Promise<{ id: string }>;
};

export async function generateMetadata({ params }: PageProps) {
  const { id } = await params; // ✅ unwrap params

  const story = stories.find(
    (s) => String(s.id) === String(id)
  );

  return {
    title: story
      ? `${story.user.username}'s Story`
      : "Story",
    description: "Instagram-like stories experience",
    openGraph: {
      title: story
        ? `${story.user.username}'s Story`
        : "Story",
      images: story ? [story.mediaUrl] : [],
    },
  };
}

export default async function StoryPage({ params }: PageProps) {
  const { id } = await params; // ✅ unwrap again

  return <StoryViewer storyId={id} />;
}
