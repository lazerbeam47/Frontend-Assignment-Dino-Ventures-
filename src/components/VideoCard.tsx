import { Video, Category } from "@/types/video";
import { usePlayer } from "@/context/PlayerContext";
import { motion } from "framer-motion";

interface VideoCardProps {
  video: Video;
  category: Category;
  compact?: boolean;
}

export default function VideoCard({ video, category, compact }: VideoCardProps) {
  const { playVideo } = usePlayer();

  if (compact) {
    return (
      <motion.button
        whileTap={{ scale: 0.97 }}
        onClick={() => playVideo(video, category)}
        className="flex gap-3 p-2 rounded-lg hover:bg-accent/50 transition-colors w-full text-left"
      >
        <div className="relative w-[120px] min-w-[120px] aspect-video rounded-md overflow-hidden bg-muted">
          <img
            src={video.thumbnailUrl}
            alt={video.title}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {video.duration && (
            <span className="absolute bottom-1 right-1 bg-background/90 text-foreground text-[10px] font-medium px-1 rounded">
              {video.duration}
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0 py-0.5">
          <p className="text-sm font-medium text-foreground line-clamp-2 leading-snug">
            {video.title}
          </p>
          <p className="text-xs text-muted-foreground mt-1">{category.name}</p>
        </div>
      </motion.button>
    );
  }

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      onClick={() => playVideo(video, category)}
      className="w-full text-left group"
    >
      <div className="relative aspect-video rounded-xl overflow-hidden bg-muted">
        <img
          src={video.thumbnailUrl}
          alt={video.title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <div className="video-gradient absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity" />
        {video.duration && (
          <span className="absolute bottom-2 right-2 bg-background/90 text-foreground text-xs font-medium px-1.5 py-0.5 rounded">
            {video.duration}
          </span>
        )}
      </div>
      <div className="mt-2.5 px-1">
        <h3 className="text-sm font-medium text-foreground line-clamp-2 leading-snug">
          {video.title}
        </h3>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="text-xs bg-primary/15 text-primary px-2 py-0.5 rounded-full font-medium">
            {category.name}
          </span>
        </div>
      </div>
    </motion.button>
  );
}
