export function createPageUrl(pageName: string): string {
  const basePath = import.meta.env.BASE_URL || '/';
  const pageMap: Record<string, string> = {
    'Career': '/',
    'SWOT': '/swot',
    'Nemesis': '/nemesis'
  };
  
  return `${basePath}${pageMap[pageName] || '/'}`.replace(/\/+/g, '/');
}

