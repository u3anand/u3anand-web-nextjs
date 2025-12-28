import Navigation from "@/components/Navigation";
import DeepDiveCard from "@/components/DeepDiveCard";
import { deepDives } from "@/data/content";
import Link from "next/link";

export default function DeepDivesPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navigation />
      <main className="pt-24 px-4 pb-20">
        <div className="max-w-6xl mx-auto">
          <div className="space-y-12">
            {/* Header */}
            <div>
              <Link 
                href="/"
                className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-100 mb-4 inline-block"
              >
                ← Back to Home
              </Link>
              <h1 className="text-5xl font-bold mb-4">Deep Dives</h1>
              <p className="text-lg text-gray-600 dark:text-gray-400">
                In-depth explorations
              </p>
            </div>

            {/* Deep Dives Grid */}
            {deepDives.length > 0 ? (
              <div className="grid grid-cols-1 gap-8">
                {deepDives.map((deepDive) => (
                  <Link key={deepDive.id} href={`/deepdives/${deepDive.id}`}>
                    <DeepDiveCard deepDive={deepDive} />
                  </Link>
                ))}
              </div>
            ) : (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500 dark:text-gray-400 mb-4">
                  No deep dives yet. Check back soon!
                </p>
              </div>
            )}
          </div>
        </div>
      </main>
      <footer className="py-8 text-center text-gray-500 dark:text-gray-400 border-t border-gray-200 dark:border-gray-800">
        <p>© {new Date().getFullYear()} All rights reserved.</p>
      </footer>
    </div>
  );
}

