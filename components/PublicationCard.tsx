import { Publication } from "@/data/content";
import { FileText, ExternalLink } from "lucide-react";

interface PublicationCardProps {
  publication: Publication;
}

export default function PublicationCard({ publication }: PublicationCardProps) {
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
    <article className="group bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 overflow-hidden hover:shadow-lg transition-all duration-300">
      <div className="p-6 space-y-4">
        {/* Type Badge & Year */}
        <div className="flex items-center gap-3">
          <span className={`px-3 py-1 text-xs font-medium rounded-full ${getBadgeColor(publication.type)}`}>
            {publication.type.toUpperCase()}
          </span>
          <span className="text-sm text-gray-500 dark:text-gray-400">
            {publication.year}
          </span>
        </div>

        {/* Title */}
        <h3 className="text-xl font-semibold group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
          {publication.title}
        </h3>

        {/* Authors */}
        <p className="text-sm text-gray-600 dark:text-gray-400">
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
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300">
          {publication.venue}
        </p>

        {/* Links */}
        {(publication.pdf || publication.arxiv) && (
          <div className="flex gap-3 pt-2">
            {publication.pdf && (
              <a
                href={publication.pdf}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <FileText className="w-4 h-4" />
                PDF
              </a>
            )}
            {publication.arxiv && (
              <a
                href={publication.arxiv}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                arXiv
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}

