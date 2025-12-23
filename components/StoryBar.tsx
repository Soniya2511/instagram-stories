"use client";

import { stories } from "@/data/stories";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function StoryBar() {
  const router = useRouter();
  const [viewedStories, setViewedStories] = useState<Record<string, boolean>>(
    {}
  );

  // ✅ Read sessionStorage ONLY on client
  useEffect(() => {
    const viewed: Record<string, boolean> = {};

    stories.forEach((story) => {
      viewed[story.id] =
        sessionStorage.getItem(`viewed-${story.id}`) === "true";
    });

    setViewedStories(viewed);
  }, []);

  return (
    <div className="flex gap-4 overflow-x-auto px-2 py-4">
      {stories.map((story) => {
        const isViewed = viewedStories[story.id];

        return (
          <div
            key={story.id}
            onClick={() => router.push(`/story/${story.id}`)}
            className="flex flex-col items-center cursor-pointer min-w-[72px]"
          >
            <div
              className={`p-[2px] rounded-full ${
                isViewed
                  ? "bg-gray-600"
                  : "bg-gradient-to-tr from-pink-500 via-red-500 to-yellow-500"
              }`}
            >
              <img
                src={story.user.avatar}
                alt={story.user.username}
                className="w-16 h-16 rounded-full border-2 border-black object-cover"
              />
            </div>

            <span className="text-xs mt-1 truncate w-16 text-center">
              {story.user.username}
            </span>
          </div>
        );
      })}
    </div>
  );
}
