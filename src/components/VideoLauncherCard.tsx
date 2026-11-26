"use client";

import { useState } from "react";
import { Play, X, ExternalLink } from "lucide-react";
import { VideoResource } from "@/types/course";

interface VideoLauncherCardProps {
  video: VideoResource;
}

export function VideoLauncherCard({ video }: VideoLauncherCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="rounded-xl border border-neutral-200 bg-white overflow-hidden transition-colors hover:border-neutral-300">
      <div className="flex items-center justify-between gap-3 px-4 py-3">
        <button
          type="button"
          onClick={() => setIsOpen((v) => !v)}
          className="flex flex-1 items-center gap-3 text-left cursor-pointer"
        >
          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-neutral-900 text-white transition-transform hover:scale-105">
            {isOpen ? <X className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 fill-current ml-0.5" />}
          </span>
          <div className="min-w-0">
            <p className="text-sm font-medium text-neutral-900 truncate">
              {video.title}
            </p>
            <p className="text-xs text-neutral-500">
              {video.whenToWatch} · {video.duration}
            </p>
          </div>
        </button>

        <div className="flex shrink-0 items-center gap-3">
          <button
            type="button"
            onClick={() => setIsOpen((v) => !v)}
            className="text-xs font-semibold text-sky-700 hover:text-sky-900 cursor-pointer"
          >
            {isOpen ? "Hide" : "Watch here"}
          </button>
          <a
            href={`https://www.youtube.com/watch?v=${video.youtubeId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-neutral-400 hover:text-neutral-700"
            title="Open on YouTube"
          >
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {isOpen && (
        <div className="border-t border-neutral-100 bg-neutral-50 p-4">
          <div className="relative aspect-video w-full overflow-hidden rounded-lg bg-black">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?rel=0&modestbranding=1`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="h-full w-full"
            />
          </div>
          <p className="mt-2.5 text-xs text-neutral-500">{video.summary}</p>
        </div>
      )}
    </div>
  );
}
