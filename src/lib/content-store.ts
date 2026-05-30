import { ContentPage, ContentModule } from "@/types/content";

const pages: Map<string, ContentPage> = new Map();
const modules: Map<string, ContentModule> = new Map();

export function storePage(page: ContentPage): void {
  pages.set(page.id, page);
}

export function getPage(id: string): ContentPage | undefined {
  return pages.get(id);
}

export function getAllPages(): ContentPage[] {
  return Array.from(pages.values());
}

export function updatePage(
  id: string,
  updates: Partial<ContentPage>
): ContentPage | undefined {
  const page = pages.get(id);
  if (!page) return undefined;
  const updated = { ...page, ...updates, updatedAt: new Date().toISOString() };
  pages.set(id, updated);
  return updated;
}

export function deletePage(id: string): boolean {
  return pages.delete(id);
}

export function storeModule(mod: ContentModule): void {
  modules.set(mod.id, mod);
}

export function getModule(id: string): ContentModule | undefined {
  return modules.get(id);
}

export function getAllModules(): ContentModule[] {
  return Array.from(modules.values()).sort((a, b) => a.order - b.order);
}

export function updateModule(
  id: string,
  updates: Partial<ContentModule>
): ContentModule | undefined {
  const mod = modules.get(id);
  if (!mod) return undefined;
  const updated = { ...mod, ...updates };
  modules.set(id, updated);
  return updated;
}

export function deleteModule(id: string): boolean {
  return modules.delete(id);
}
