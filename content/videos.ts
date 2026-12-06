import { videoSchema } from "@/lib/content/schemas";
import { z } from "zod";

// TODO(dawid): add episodes of "Człowiek in the Loop" (youtubeId = the 11-char ID
// from the video URL, publishedAt = YYYY-MM-DD). Left empty on purpose: I don't
// know the IDs and won't invent them. Mark 1 best episode as featured: true.
export const videos = z.array(videoSchema).parse([]);
