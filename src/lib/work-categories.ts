import categoryCatalog from "../data/categories.json";

type WorkCategory = (typeof categoryCatalog)[number];

export function matchesCategory(workCategories: string[], category: WorkCategory) {
  return (category.members ?? [category.id]).some(member => workCategories.includes(member));
}

export function workFilterIds(workCategories: string[]) {
  return categoryCatalog.filter(category => matchesCategory(workCategories, category)).map(category => category.id);
}

export { categoryCatalog };
