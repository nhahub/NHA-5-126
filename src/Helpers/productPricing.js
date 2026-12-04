export const getProductPricing = (product) => {
  const alreadyNormalized = product.originalPrice !== undefined;

  const originalPrice = alreadyNormalized
    ? Number(product.originalPrice)
    : Number(product.price);

  const discount = Number(product.discountPercentage) || 0;

  const hasDiscount = discount > 0 && discount < 100;

  const sellingPrice = alreadyNormalized
    ? Number(product.price)
    : hasDiscount
      ? originalPrice * (1 - discount / 100)
      : originalPrice;

  return {
    ...product,
    originalPrice,
    price: Number(sellingPrice.toFixed(2)),
    hasDiscount,
  };
};