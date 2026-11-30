import { useParams } from "react-router-dom";
import CatalogPage from "../components/products/CatalogPage";
import useProducts from "../Helpers/useProducts";

export default function CategoryDetails() {
  const { categoryName } = useParams();
  const { products, loading, error } = useProducts();

  // هنا بنحدد المنتجات اللي هتظهر في كل قسم
  const categoryFilters = {
    smartphones: (p) => p.category === "smartphones",
    laptops: (p) => p.category === "laptops",

    audio: (p) =>
      p.category === "mobile-accessories" &&
      /airpods|headphones|headset|speaker|sony wh/i.test(p.title),

    smartwatches: (p) =>
      p.category === "mobile-accessories" && /watch/i.test(p.title),

    // هنا بنعرض منتجات اللابتوب في قسم Gaming
    gaming: (p) => p.category === "laptops",

    accessories: (p) => p.category === "mobile-accessories",
  };

  const titles = {
    smartphones: "SMARTPHONES",
    laptops: "LAPTOPS",
    audio: "AUDIO",
    smartwatches: "SMARTWATCHES",
    gaming: "GAMING",
    accessories: "ACCESSORIES",
  };

  // بنجيب الفلتر المناسب للقسم اللي اتفتح
  const filterProducts = categoryFilters[categoryName];

  const filteredProducts = filterProducts
    ? products.filter(filterProducts)
    : [];

  return (
    <CatalogPage
      eyebrow="Shop By Category"
      title={titles[categoryName] || "CATEGORY"}
      description="Explore our collection."
      products={filteredProducts}
      loading={loading}
      error={error}
    />
  );
}