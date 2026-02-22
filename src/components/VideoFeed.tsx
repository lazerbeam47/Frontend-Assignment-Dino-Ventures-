import { videoData } from "@/data/videos";
import VideoCard from "./VideoCard";
import { motion } from "framer-motion";

export default function VideoFeed() {
  return (
    <div className="pb-20">
      {videoData.map((group, gi) => (
        <section key={group.category.slug} className="mb-8">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: gi * 0.1 }}
            className="flex items-center gap-3 px-4 mb-4"
          >
            <img
              src={group.category.iconUrl}
              alt={group.category.name}
              className="w-8 h-8 rounded-lg"
            />
            <h2 className="text-lg font-bold text-foreground">
              {group.category.name}
            </h2>
            <span className="text-xs text-muted-foreground ml-auto">
              {group.contents.length} videos
            </span>
          </motion.div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 px-4">
            {group.contents.map((video, vi) => (
              <motion.div
                key={video.slug}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: gi * 0.1 + vi * 0.03 }}
              >
                <VideoCard video={video} category={group.category} />
              </motion.div>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
