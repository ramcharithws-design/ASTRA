import { useState } from "react";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import SectionTitle from "../common/SectionTitle";
import Container from "../common/Container";
import siteConfig from "../../data/siteConfig";

// Video showcase / showreel section. Videos are lazy-loaded: the <video>
// element is only mounted once the user clicks play, keeping initial page
// weight low. Edit src/data/siteConfig.js -> videoShowcase to change entries.
export default function VideoShowcase() {
  const { videoShowcase } = siteConfig;
  const [playingId, setPlayingId] = useState(null);

  return (
    <section className="relative bg-base-bg py-28 md:py-36">
      <Container>
        <SectionTitle
          eyebrow={videoShowcase.eyebrow}
          heading={videoShowcase.heading}
          highlightWord="Motion"
          description={videoShowcase.description}
        />

        <div className="mt-16 grid gap-6 md:grid-cols-3">
          {videoShowcase.videos.map((video, index) => (
            <motion.div
              key={video.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative aspect-[9/12] overflow-hidden rounded-2xl border border-white/5 bg-base-card"
            >
              {playingId === video.id && video.videoUrl ? (
                <video
                  src={video.videoUrl}
                  controls
                  autoPlay
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  {video.thumbnail ? (
                    <img src={video.thumbnail} alt={video.title} loading="lazy" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-base-card to-[#1c1a12]">
                      <span className="font-display text-lg text-white/10">{video.title}</span>
                    </div>
                  )}
                  <div className="absolute inset-0 bg-black/40 transition-colors duration-300 group-hover:bg-black/55" />
                  <button
                    onClick={() => setPlayingId(video.id)}
                    aria-label={`Play ${video.title}`}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <span className="flex h-16 w-16 items-center justify-center rounded-full bg-gold/90 text-base-bg shadow-gold transition-transform duration-300 group-hover:scale-110">
                      <Play size={22} className="ml-0.5" fill="currentColor" />
                    </span>
                  </button>
                  <p className="absolute bottom-4 left-4 right-4 text-sm font-medium text-ink">{video.title}</p>
                </>
              )}
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
