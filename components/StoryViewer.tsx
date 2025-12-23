"use client";

import { stories } from "@/data/stories";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import ProgressBar from "./ProgressBar";

export default function StoryViewer({ storyId }: { storyId: string }) {
  const router = useRouter();
  const index = stories.findIndex(
    (s) => String(s.id) === String(storyId)
  );
  const story = index !== -1 ? stories[index] : null;

  const [progress, setProgress] = useState<number>(0);
  const hasNavigated = useRef(false); // 🔑 prevents double navigation

  if (!story) {
    return (
      <div className="fixed inset-0 bg-black text-white flex items-center justify-center">
        Story not found
      </div>
    );
  }

  // Progress timer
  useEffect(() => {
    sessionStorage.setItem(`viewed-${storyId}`, "true");
    setProgress(0);
    hasNavigated.current = false;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [storyId]);

  // Auto move (ONCE)
  useEffect(() => {
    if (progress === 100 && !hasNavigated.current) {
      hasNavigated.current = true;

      if (stories[index + 1]) {
        router.push(`/story/${stories[index + 1].id}`);
      }
    }
  }, [progress, index, router]);

  const next = () => {
    if (stories[index + 1]) {
      router.push(`/story/${stories[index + 1].id}`);
    }
  };

  const prev = () => {
    if (stories[index - 1]) {
      router.push(`/story/${stories[index - 1].id}`);
    }
  };

  return (
    <div className="fixed inset-0 bg-black">
      <ProgressBar progress={progress} />

      {/* Tap zones */}
      <div className="absolute inset-0 flex z-10">
        <div className="w-1/2" onClick={prev}></div>
        <div className="w-1/2" onClick={next}></div>
      </div>

      {/* Story media */}
      <div className="absolute inset-0 bg-black">
  {/* blurred background */}
  <img
    src={story.mediaUrl}
    className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-40"
  />

  {/* main story */}
  <div className="absolute inset-0 flex items-center justify-center">
    <img
        src={story.mediaUrl}
        alt="story"
        className="h-full w-auto object-cover"
        />
    </div>
    </div>


      {/* Header */}
      <div className="absolute top-4 left-4 flex items-center gap-2 z-20">
        <img
            src={story.user.avatar}
            className="w-8 h-8 rounded-full"
        />
        <div className="flex items-center gap-2 text-sm">
            <span className="font-medium">
            {story.user.username}
            </span>
            <span className="text-white/70 text-xs">
            {story.timestamp}
            </span>
        </div>
        </div>

    </div>
  );

  {/* Viewers */}
    <div className="absolute bottom-4 left-4 text-xs text-white/80 z-20">
    Viewed in this session
    </div>
}

