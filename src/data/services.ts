import { corePages } from './services-core';
import { itPage } from './services-it';

export const services = [itPage, ...corePages];
export const getService = (path: string) => services.find((s) => s.path === path);
