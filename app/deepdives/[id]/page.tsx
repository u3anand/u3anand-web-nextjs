"use client";

import { use, useEffect, useState } from "react";
import Navigation from "@/components/Navigation";
import { deepDives } from "@/data/content";
import { Calendar, Github, Youtube } from "lucide-react";
import Link from "next/link";
import ReactMarkdown from "react-markdown";

export default function DeepDivePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const deepDive = deepDives.find((d) => d.id === id);
  const [markdownContent, setMarkdownContent] = useState<string>("");
  const hasMarkdown = !!deepDive?.markdown;

  useEffect(() => {
    if (deepDive?.markdown) {
      fetch(deepDive.markdown)
        .then((res) => res.text())
        .then((text) => {
          setMarkdownContent(text);
        })
        .catch((err) => {
          console.error("Error loading markdown:", err);
        });
    }
  }, [deepDive]);

  if (!deepDive) {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <Navigation />
        <main className="pt-24 px-4 pb-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Deep Dive Not Found</h1>
            <Link href="/deepdives" className="text-blue-600 dark:text-blue-400">
              ← Back to Deep Dives
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const formattedDate = new Date(deepDive.date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />
      <main className="pt-24 px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href="/deepdives"
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 inline-block"
          >
            ← Back to Deep Dives
          </Link>

          {/* Header */}
          <article className="space-y-6">
            <div>
              <h1 className="text-5xl font-bold mb-4">{deepDive.title}</h1>
              <p className="text-xl text-gray-600 dark:text-gray-400 mb-4">
                {deepDive.description}
              </p>

              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-400 mb-4">
                <Calendar className="w-4 h-4" />
                {formattedDate}
              </div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-6">
                {deepDive.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* Links */}
              {(deepDive.github || deepDive.youtubeId) && (
                <div className="flex gap-4 mb-8">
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

            {/* YouTube Embed */}
            {deepDive.youtubeId && (
              <div className="aspect-video rounded-lg overflow-hidden border border-gray-200 dark:border-gray-800">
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

            {/* Markdown Content */}
            {hasMarkdown && (
              <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
                {!markdownContent ? (
                  <div className="text-center py-12 text-gray-500">
                    Loading content...
                  </div>
                ) : (
                  <div className="prose prose-lg dark:prose-invert max-w-none">
                    <ReactMarkdown>{markdownContent}</ReactMarkdown>
                  </div>
                )}
              </div>
            )}
          </article>
        </div>
      </main>
      <footer className="py-8 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

