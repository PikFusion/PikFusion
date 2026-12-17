import { corePages } from './services-core';
import { itPages } from './services-it';

export const services = [...itPages, ...corePages];
export const getService = (path: string) => services.find((s) => s.path === path);
