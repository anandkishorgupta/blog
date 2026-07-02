
export const CATEGORIES = [
  "Technology",
  "Lifestyle",
  "Travel",
  "Food",
  "Business",
  "Health",
  "Education",
  "Entertainment",
];

export function getCategory(post) {
  if (post?.category) return post.category;
  const seed = Number(post?.userId ?? post?.id ?? 0);
  return CATEGORIES[seed % CATEGORIES.length];
}
