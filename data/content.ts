/**
 * Legacy export file for backward compatibility
 * 
 * This file re-exports types and data functions.
 * New code should import directly from:
 * - @/data/types for TypeScript interfaces
 * - @/data/api for data access functions
 */

// Re-export types
export type {
  Project,
  DeepDive,
  Publication,
  Experience,
  PersonalInfo,
} from "./types";

// Re-export data access functions
export {
  getPersonalInfo,
  getProjects,
  getProjectById,
  getPublications,
  getPublicationById,
  getExperiences,
  getExperienceById,
  getDeepDives,
  getDeepDiveById,
} from "./api";

// Re-export data for components that directly access arrays
// (these should eventually be migrated to use the API functions)
export const personalInfo = getPersonalInfo();
export const projects = getProjects();
export const publications = getPublications();
export const experiences = getExperiences();
export const deepDives = getDeepDives();

// Import the functions
import {
  getPersonalInfo,
  getProjects,
  getPublications,
  getExperiences,
  getDeepDives,
} from "./api";
