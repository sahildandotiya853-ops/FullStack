const KEY = "wishlist";

export const getWishlistIds = () => {
  return JSON.parse(localStorage.getItem(KEY)) || [];
};

export const saveWishlistIds = (ids) => {
  localStorage.setItem(KEY, JSON.stringify(ids));
};

export const addWishlistId = (id) => {
  const ids = getWishlistIds();
  if (!ids.includes(id)) {
    saveWishlistIds([...ids, id]);
  }
};

export const removeWishlistId = (id) => {
  const ids = getWishlistIds().filter((pid) => pid !== id);
  saveWishlistIds(ids);
};

export const isWishlisted = (id) => {
  return getWishlistIds().includes(id);
};
