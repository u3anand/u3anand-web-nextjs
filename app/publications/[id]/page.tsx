"use client";

import { use } from "react";
import Navigation from "@/components/Navigation";
import { publications } from "@/data/content";
import { FileText, ExternalLink } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function PublicationPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const publication = publications.find((p) => p.id === id);

  if (!publication) {
    return (
      <div className="min-h-screen bg-white dark:bg-black">
        <Navigation />
        <main className="pt-24 px-4 pb-20">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-4xl font-bold mb-4">Publication Not Found</h1>
            <Link href="/publications" className="text-blue-600 dark:text-blue-400">
              ← Back to Publications
            </Link>
          </div>
        </main>
      </div>
    );
  }

  const getBadgeColor = (type: string) => {
    switch (type) {
      case "conference":
        return "bg-purple-50 dark:bg-purple-900/20 text-purple-700 dark:text-purple-300";
      case "journal":
        return "bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300";
      case "preprint":
        return "bg-orange-50 dark:bg-orange-900/20 text-orange-700 dark:text-orange-300";
      case "workshop":
        return "bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300";
      default:
        return "bg-gray-50 dark:bg-gray-900/20 text-gray-700 dark:text-gray-300";
    }
  };

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />
      <main className="pt-24 px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          {/* Back Link */}
          <Link
            href="/publications"
            className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-6 inline-block"
          >
            ← Back to Publications
          </Link>

          {/* Header */}
          <article className="space-y-6">
            <div>
              {/* Type Badge & Year */}
              <div className="flex items-center gap-3 mb-4">
                <span className={`px-3 py-1 text-xs font-medium rounded-full ${getBadgeColor(publication.type)}`}>
                  {publication.type.toUpperCase()}
                </span>
                <span className="text-sm text-gray-500 dark:text-gray-400">
                  {publication.year}
                </span>
              </div>

              <h1 className="text-4xl font-bold mb-4">{publication.title}</h1>

              {/* Authors */}
              <p className="text-lg text-gray-600 dark:text-gray-400 mb-3">
                {publication.authors.map((author, index) => (
                  <span key={index}>
                    <span className={author === "Utkarsh Anand" ? "font-semibold text-gray-900 dark:text-gray-100" : ""}>
                      {author}
                    </span>
                    {index < publication.authors.length - 1 && ", "}
                  </span>
                ))}
              </p>

              {/* Venue */}
              <p className="text-lg font-medium text-gray-700 dark:text-gray-300 mb-6">
                {publication.venue}
              </p>

              {/* Links */}
              {(publication.pdf || publication.arxiv) && (
                <div className="flex gap-4 mb-8">
                  {publication.pdf && (
                    <a
                      href={publication.pdf}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                    >
                      <FileText className="w-4 h-4" />
                      Download PDF
                    </a>
                  )}
                  {publication.arxiv && (
                    <a
                      href={publication.arxiv}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                      View on arXiv
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Paper Image/Figure */}
            {publication.image && (
              <div className="border border-gray-200 dark:border-gray-800 rounded-lg overflow-hidden">
                <Image
                  src={publication.image}
                  alt={`${publication.title} figure`}
                  width={800}
                  height={400}
                  className="w-full h-auto"
                />
              </div>
            )}

            {/* Abstract */}
            {publication.abstract && (
              <div className="border-t border-gray-200 dark:border-gray-800 pt-8">
                <h2 className="text-2xl font-bold mb-4">Abstract</h2>
                <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
                  {publication.abstract}
                </p>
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

