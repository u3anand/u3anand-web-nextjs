/**
 * Data Service Layer
 * 
 * This module provides a clean API for accessing data.
 * Currently fetches from local sources, but can be easily
 * swapped to fetch from a database, CMS, or API.
 */

import type { PersonalInfo, Project, Publication, Experience, DeepDive } from "./types";
import * as local from "./sources/local";

// ============================================
// PERSONAL INFO
// ============================================

export function getPersonalInfo(): PersonalInfo {
  return local.personalInfo;
}

// ============================================
// PROJECTS
// ============================================

export function getProjects(): Project[] {
  return local.projects;
}

export function getProjectById(id: string): Project | undefined {
  return local.projects.find((p) => p.id === id);
}

// ============================================
// PUBLICATIONS
// ============================================

export function getPublications(): Publication[] {
  return local.publications;
}

export function getPublicationById(id: string): Publication | undefined {
  return local.publications.find((p) => p.id === id);
}

// ============================================
// EXPERIENCE
// ============================================

export function getExperiences(): Experience[] {
  return local.experiences;
}

export function getExperienceById(id: string): Experience | undefined {
  return local.experiences.find((e) => e.id === id);
}

// ============================================
// DEEP DIVES
// ============================================

export function getDeepDives(): DeepDive[] {
  return local.deepDives;
}

export function getDeepDiveById(id: string): DeepDive | undefined {
  return local.deepDives.find((d) => d.id === id);
}

// ============================================
// FUTURE: Database/API Implementation Example
// ============================================

/*
// Uncomment and modify when moving to database/API:

export async function getProjects(): Promise<Project[]> {
  const response = await fetch('/api/projects');
  return response.json();
}

export async function getPublications(): Promise<Publication[]> {
  const db = await connectToDatabase();
  return db.collection('publications').find().toArray();
}
*/

