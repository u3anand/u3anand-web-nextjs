import { deepDives } from "@/data/content";
import DeepDiveCard from "./DeepDiveCard";

export default function DeepDives() {
  return (
    <section id="deepdives" className="min-h-screen py-20 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Deep Dives</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Deep Dives I want to write about
            </p>
          </div>

          <div className="space-y-8">
            {deepDives.map((deepDive) => (
              <DeepDiveCard key={deepDive.id} deepDive={deepDive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

