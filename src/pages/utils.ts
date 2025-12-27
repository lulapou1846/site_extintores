export const createPageUrl = (pageName: string): string => {
  return `/${pageName.toLowerCase()}`;
};

export const parsePageUrl = (url: string): string => {
  return url.replace(/\//g, '').toLowerCase();
};
