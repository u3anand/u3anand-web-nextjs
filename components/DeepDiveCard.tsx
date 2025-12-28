import { DeepDive } from "@/data/content";
import { Calendar, Github, Youtube } from "lucide-react";

interface DeepDiveCardProps {
  deepDive: DeepDive;
}

export default function DeepDiveCard({ deepDive }: DeepDiveCardProps) {
  const formattedDate = new Date(deepDive.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <article className="group bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-6 space-y-4">
        {/* Date */}
        <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400">
          <Calendar className="w-4 h-4" />
          {formattedDate}
        </div>

        {/* Title & Description */}
        <div className="space-y-2">
          <h3 className="text-2xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            {deepDive.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400">
            {deepDive.description}
          </p>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2">
          {deepDive.tags.map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* YouTube Embed */}
        {deepDive.youtubeId && (
          <div className="aspect-video rounded-lg overflow-hidden">
            <iframe
              width="100%"
              height="100%"
              src={`https://www.youtube.com/embed/${deepDive.youtubeId}`}
              title={deepDive.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        )}

        {/* Links */}
        {(deepDive.github || deepDive.youtubeId) && (
          <div className="flex gap-4 pt-2">
            {deepDive.github && (
              <a
                href={deepDive.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <Github className="w-4 h-4" />
                View on GitHub
              </a>
            )}
            {deepDive.youtubeId && (
              <a
                href={`https://www.youtube.com/watch?v=${deepDive.youtubeId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <Youtube className="w-4 h-4" />
                Watch on YouTube
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

