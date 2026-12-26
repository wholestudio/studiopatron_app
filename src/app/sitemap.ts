import type { MetadataRoute } from 'next';

import { getSiteUrl } from '@/infra/config/env';
import { routes } from '@/shared/constants/routes';

const staticPaths = [
  routes.home,
  routes.about,
  routes.services,
  routes.projects,
  routes.designIdeas,
  routes.modularKitchen,
  routes.wardrobe,
  routes.livingRoom,
  routes.masterBedroom,
  routes.kidsBedroom,
  routes.crockeryUnits,
  routes.bedroom,
  routes.bathroom,
  routes.hyderabad,
  routes.vizag,
  routes.howItWorks,
  routes.offerings,
  routes.products,
  routes.blog,
  routes.contact,
  routes.terms,
  routes.privacy,
  routes.refer,
  routes.career,
  routes.quote,
  routes.calculator,
];

export default function sitemap(): MetadataRoute.Sitemap {
  const siteUrl = getSiteUrl();

  return staticPaths.map((path) => ({
    url: `${siteUrl}${path === '/' ? '' : path}`,
    lastModified: new Date(),
    changeFrequency: path === '/' ? 'weekly' : 'monthly',
    priority: path === '/' ? 1 : 0.7,
  }));
}
