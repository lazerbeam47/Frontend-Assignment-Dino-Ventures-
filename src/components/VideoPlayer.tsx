import { usePlayer } from "@/context/PlayerContext";
import { getRelatedVideos, getNextVideo } from "@/data/videos";
import VideoCard from "./VideoCard";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown, X, ArrowLeft } from "lucide-react";
import { useState, useCallback, useEffect, useRef } from "react";

export default function VideoPlayer() {
  const { currentVideo, currentCategory, isMinimized, minimize, restore, close, playVideo, isPlaying, togglePlay, setIsPlaying } = usePlayer();
  const [autoPlayCountdown, setAutoPlayCountdown] = useState<number | null>(null);
  const countdownRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const relatedVideos = currentCategory
    ? getRelatedVideos(currentCategory.slug, currentVideo?.slug)
    : [];

  const nextVideo = currentCategory && currentVideo
    ? getNextVideo(currentCategory.slug, currentVideo.slug)
    : null;

  const startAutoPlay = useCallback(() => {
    if (!nextVideo || !currentCategory) return;
    setAutoPlayCountdown(3);
    countdownRef.current = setInterval(() => {
      setAutoPlayCountdown((prev) => {
        if (prev === null || prev <= 1) {
          if (countdownRef.current) clearInterval(countdownRef.current);
          if (nextVideo && currentCategory) {
            playVideo(nextVideo, currentCategory);
          }
          return null;
        }
        return prev - 1;
      });
    }, 1000);
  }, [nextVideo, currentCategory, playVideo]);

  const cancelAutoPlay = useCallback(() => {
    if (countdownRef.current) clearInterval(countdownRef.current);
    setAutoPlayCountdown(null);
  }, []);

  useEffect(() => {
    return () => {
      if (countdownRef.current) clearInterval(countdownRef.current);
    };
  }, [currentVideo]);

  useEffect(() => {
    cancelAutoPlay();
  }, [currentVideo, cancelAutoPlay]);

  if (!currentVideo || !currentCategory) return null;

  const embedUrl = `${currentVideo.mediaUrl}?autoplay=1&enablejsapi=1&rel=0&modestbranding=1&playsinline=1`;

  // Minimized mini-player
  if (isMinimized) {
    return (
      <motion.div
        initial={{ y: 100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        exit={{ y: 100, opacity: 0 }}
        className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border safe-bottom"
        onClick={restore}
      >
        <div className="flex items-center gap-3 p-2 pr-3">
          <div className="relative w-[100px] min-w-[100px] aspect-video rounded-md overflow-hidden bg-muted">
            <img
              src={currentVideo.thumbnailUrl}
              alt={currentVideo.title}
              className="w-full h-full object-cover"
            />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-foreground line-clamp-1">
              {currentVideo.title}
            </p>
            <p className="text-xs text-muted-foreground">{currentCategory.name}</p>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); togglePlay(); }}
            className="p-2 text-foreground hover:text-primary transition-colors"
          >
            {isPlaying ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M8 5v14l11-7z"/></svg>
            )}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); close(); }}
            className="p-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <X className="w-[18px] h-[18px]" />
          </button>
        </div>
      </motion.div>
    );
  }

  // Theater mode — full-width video in page flow
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-background overflow-y-auto"
    >
      {/* Theater video section — full width, dark bg */}
      <div className="w-full bg-black">
        {/* Top bar with controls over the video area */}
        <div className="relative w-full max-w-6xl mx-auto">
          {/* Controls overlay */}
          <div className="absolute top-0 left-0 right-0 z-10 flex items-center justify-between p-3">
            <button
              onClick={close}
              className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-background/70 transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <button
              onClick={minimize}
              className="p-2 rounded-full bg-background/50 backdrop-blur-sm text-foreground hover:bg-background/70 transition-colors"
            >
              <ChevronDown className="w-5 h-5" />
            </button>
          </div>

          {/* Video iframe */}
          <div className="w-full aspect-video">
            <iframe
              src={embedUrl}
              className="w-full h-full"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={currentVideo.title}
            />
          </div>
        </div>
      </div>

      {/* Content below video */}
      <div className="max-w-6xl mx-auto">
        {/* Video info */}
        <div className="px-4 py-4 lg:px-6">
          <h1 className="text-lg md:text-xl font-semibold text-foreground leading-snug">
            {currentVideo.title}
          </h1>
          <div className="flex items-center gap-2 mt-2">
            <span className="text-xs bg-primary/15 text-primary px-2.5 py-0.5 rounded-full font-medium">
              {currentCategory.name}
            </span>
            {currentVideo.duration && (
              <span className="text-xs text-muted-foreground">{currentVideo.duration}</span>
            )}
          </div>
        </div>

        {/* Auto-play next countdown */}
        <AnimatePresence>
          {autoPlayCountdown !== null && nextVideo && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="mx-4 lg:mx-6 mb-3 p-3 rounded-lg bg-secondary flex items-center justify-between"
            >
              <div>
                <p className="text-sm text-foreground">
                  Next: <span className="font-medium">{nextVideo.title}</span>
                </p>
                <p className="text-xs text-muted-foreground">
                  Playing in {autoPlayCountdown}s
                </p>
              </div>
              <button
                onClick={cancelAutoPlay}
                className="text-xs font-medium text-primary px-3 py-1.5 rounded-md bg-primary/10 hover:bg-primary/20 transition-colors"
              >
                Cancel
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Related videos */}
        <div className="px-4 lg:px-6 pb-6">
          <h2 className="text-sm font-semibold text-foreground mb-3">Related Videos</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {relatedVideos.map((video) => (
              <VideoCard
                key={video.slug}
                video={video}
                category={currentCategory}
                compact
              />
            ))}
          </div>
          {relatedVideos.length === 0 && (
            <p className="text-center text-sm text-muted-foreground py-8">
              No more videos in this category
            </p>
          )}
        </div>

        {/* Auto-play trigger (dev) */}
        {nextVideo && autoPlayCountdown === null && (
          <div className="px-4 lg:px-6 pb-6">
            <button
              onClick={startAutoPlay}
              className="w-full text-xs text-muted-foreground py-2 rounded-lg border border-border hover:bg-accent transition-colors"
            >
              ▶ Simulate video end (auto-play next)
            </button>
          </div>
        )}
      </div>
    </motion.div>
  );
}
