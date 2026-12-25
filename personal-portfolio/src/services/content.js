// The only door to content. When a backend exists, change these functions and keep the shapes.
import { about } from '../data/about.js';
import { profile } from '../data/profile.js';
import { projectCategories, projects } from '../data/projects.js';
import { copy, navigation, socials } from '../data/site.js';

const sorted = () => [...projects].sort((a, b) => a.order - b.order);

const toSummary = ({ slug, title, category, year, role, featured, order, summary, cover, theme }) =>
  structuredClone({ slug, title, category, year, role, featured, order, summary, cover, theme });

export async function getSite() {
  return structuredClone({ profile, navigation, socials, copy });
}

export async function getAbout() {
  return structuredClone(about);
}

export async function getProjects() {
  return sorted().map(toSummary);
}

export async function getCategories() {
  const names = new Set([...projectCategories, ...sorted().map((project) => project.category)]);
  return [...names]
    .map((name) => ({
      name,
      slug: name.toLowerCase().replaceAll(' ', '-'),
      count: projects.filter((project) => project.category === name).length,
    }))
    .filter((category) => category.count > 0);
}

export async function getFeaturedProjects() {
  return sorted()
    .filter((project) => project.featured)
    .map(toSummary);
}

export async function getProject(slug) {
  const project = projects.find((item) => item.slug === slug);
  return project ? structuredClone(project) : null;
}

export async function getNextProject(slug) {
  const list = sorted();
  const index = list.findIndex((item) => item.slug === slug);
  return index === -1 ? null : toSummary(list[(index + 1) % list.length]);
}
