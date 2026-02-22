import Header from "@/components/Header";
import VideoFeed from "@/components/VideoFeed";

export default function Index() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-4">
        <VideoFeed />
      </main>
    </div>
  );
}
