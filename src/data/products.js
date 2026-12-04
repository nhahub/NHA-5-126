export const allowedCategories = [
  "smartphones",
  "laptops",
  "tablets",
  "mobile-accessories",
];

export const filterAllowedProducts = (products) =>
  products.filter((product) => allowedCategories.includes(product.category));


export const categories = allowedCategories;

export const brands = [
  "Apple", "Samsung", "Google", "Sony", "Bose", "Dell", "Lenovo", "Asus",
];
