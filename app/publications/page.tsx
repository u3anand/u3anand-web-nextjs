import Navigation from "@/components/Navigation";
import PublicationCard from "@/components/PublicationCard";
import { publications } from "@/data/content";
import Link from "next/link";

export default function PublicationsPage() {
  // Sort by year descending
  const sortedPublications = [...publications].sort((a, b) => b.year - a.year);

  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />
      <main className="pt-24 px-4 pb-20">
        <div className="max-w-4xl mx-auto">
          <div className="space-y-12">
            {/* Header */}
            <div>
              <Link 
                href="/"
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4 inline-block"
              >
                ← Back to Home
              </Link>
              <h1 className="text-5xl font-bold mb-4">Publications</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                Research papers and academic publications
              </p>
            </div>

            {/* Publications List */}
            <div className="space-y-8">
              {sortedPublications.map((publication) => (
                <Link key={publication.id} href={`/publications/${publication.id}`}>
                  <PublicationCard publication={publication} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </main>
      <footer className="py-8 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

