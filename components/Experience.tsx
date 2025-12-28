import { experiences } from "@/data/content";
import { Briefcase, Calendar, MapPin } from "lucide-react";

export default function Experience() {
  return (
    <section id="experience" className="min-h-screen py-20 px-4 bg-gray-50 dark:bg-gray-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="space-y-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Experience</h2>
            <p className="text-lg text-gray-600 dark:text-gray-400">
              Professional journey and timeline
            </p>
          </div>

          {experiences.length > 0 ? (
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-0 md:left-8 top-0 bottom-0 w-0.5 bg-gray-300 dark:bg-gray-700" />

              {/* Timeline Items */}
              <div className="space-y-12">
                {experiences.map((exp) => {
                  const startDate = new Date(exp.startDate);
                  const endDate = exp.endDate ? new Date(exp.endDate) : null;
                  const isCurrent = !exp.endDate;

                  const formatDate = (date: Date) => {
                    return date.toLocaleDateString("en-US", {
                      year: "numeric",
                      month: "short",
                    });
                  };

                  return (
                    <div key={exp.id} className="relative pl-8 md:pl-20">
                      {/* Timeline Dot */}
                      <div className="absolute left-0 md:left-8 top-2 -translate-x-1/2">
                        <div className={`w-4 h-4 rounded-full border-4 ${
                          isCurrent 
                            ? "bg-blue-600 border-blue-600" 
                            : "bg-white dark:bg-black border-gray-300 dark:border-gray-700"
                        }`} />
                      </div>

                      {/* Content */}
                      <div className="bg-white dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-800 p-6 hover:shadow-lg transition-all duration-300">
                        {/* Header */}
                        <div className="mb-4">
                          <div className="flex items-start justify-between mb-2">
                            <h3 className="text-2xl font-semibold">{exp.title}</h3>
                            {isCurrent && (
                              <span className="px-3 py-1 text-xs font-medium bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-full">
                                Current
                              </span>
                            )}
                          </div>
                          
                          <div className="flex items-center gap-2 text-gray-700 dark:text-gray-300 font-medium mb-2">
                            <Briefcase className="w-4 h-4" />
                            {exp.company}
                          </div>

                          <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400">
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              {formatDate(startDate)} - {endDate ? formatDate(endDate) : "Present"}
                            </div>
                            {exp.location && (
                              <div className="flex items-center gap-2">
                                <MapPin className="w-4 h-4" />
                                {exp.location}
                              </div>
                            )}
                          </div>
                        </div>

                        {/* Description */}
                        <ul className="space-y-2 mb-4">
                          {exp.description.map((desc, idx) => (
                            <li key={idx} className="text-gray-700 dark:text-gray-300 flex">
                              <span className="mr-2">•</span>
                              <span>{desc}</span>
                            </li>
                          ))}
                        </ul>

                        {/* Tags */}
                        {exp.tags && exp.tags.length > 0 && (
                          <div className="flex flex-wrap gap-2">
                            {exp.tags.map((tag) => (
                              <span
                                key={tag}
                                className="px-3 py-1 text-xs bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-full"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-xl text-gray-500 dark:text-gray-400">
                Experience timeline coming soon...
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

