import { useEffect, useMemo, useState } from "react";

import Header from "./components/Header";
import CategoryHero from "./components/CategoryHero";
import ProductGrid from "./components/ProductGrid";
import Filters from "./components/Filters";

import { categories } from "./data/categories";
import { products } from "./data/products";

// discounted price
function effectivePrice(p) {
  return p.discountPrice != null && p.discountPrice < p.price ? p.discountPrice : p.price;
}

export default function App() {
  const PAGE_SIZE = 20;

  const [selectedCategory, setSelectedCategory] = useState(categories[0].id);
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const [sortOption, setSortOption] = useState("default");

  // filters
  const [selectedColors, setSelectedColors] = useState([]);
  const [priceMin, setPriceMin] = useState("");
  const [priceMax, setPriceMax] = useState("");

  // reset on category change
  useEffect(() => {
    setVisibleCount(PAGE_SIZE);
    setSelectedColors([]);
    setPriceMin("");
    setPriceMax("");
    setSortOption("default");
  }, [selectedCategory]);

  const categoryMeta = useMemo(
    () => categories.find((c) => c.id === selectedCategory),
    [selectedCategory]
  );

  const baseProducts = useMemo(
    () => products.filter((p) => p.category === selectedCategory),
    [selectedCategory]
  );

  const availableColors = useMemo(() => {
    const set = new Set(baseProducts.map((p) => p.color).filter(Boolean));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [baseProducts]);

  const toggleColor = (color) => {
    setSelectedColors((prev) =>
      prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color]
    );
  };

  const clearFilters = () => {
    setSelectedColors([]);
    setPriceMin("");
    setPriceMax("");
  };

  // filter + sort
  const filteredAndSorted = useMemo(() => {
    let list = [...baseProducts];

    // colors
    if (selectedColors.length > 0) {
      list = list.filter((p) => selectedColors.includes(p.color));
    }

    // price range
    const min = priceMin === "" ? null : Number(priceMin);
    const max = priceMax === "" ? null : Number(priceMax);

    if (min != null && !Number.isNaN(min)) list = list.filter((p) => effectivePrice(p) >= min);
    if (max != null && !Number.isNaN(max)) list = list.filter((p) => effectivePrice(p) <= max);

    // sorting
    switch (sortOption) {
      case "az":
        list.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "za":
        list.sort((a, b) => b.name.localeCompare(a.name));
        break;
      case "priceLow":
        list.sort((a, b) => effectivePrice(a) - effectivePrice(b));
        break;
      case "priceHigh":
        list.sort((a, b) => effectivePrice(b) - effectivePrice(a));
        break;
      default:
        break;
    }

    return list;
  }, [baseProducts, selectedColors, priceMin, priceMax, sortOption]);

  const visibleProducts = useMemo(
    () => filteredAndSorted.slice(0, visibleCount),
    [filteredAndSorted, visibleCount]
  );

  const canLoadMore = visibleCount < filteredAndSorted.length;

  const handleLoadMore = () => setVisibleCount((prev) => prev + PAGE_SIZE);

  return (
    <div>
      <Header
        categories={categories}
        selectedCategory={selectedCategory}
        onSelectCategory={setSelectedCategory}
      />

      <main className="container plp-page">
        <div className="row g-4">
          {/* desktop filters */}
          <aside className="col-12 col-lg-3 plp-filters-sticky d-none d-lg-block">
            <Filters
              availableColors={availableColors}
              selectedColors={selectedColors}
              onToggleColor={toggleColor}
              priceMin={priceMin}
              priceMax={priceMax}
              onChangePriceMin={setPriceMin}
              onChangePriceMax={setPriceMax}
              onClear={clearFilters}
            />
          </aside>

          {/* right side */}
          <section className="col-12 col-lg-9">
            {/* category */}
            <CategoryHero title={categoryMeta.title} description={categoryMeta.description} />

            {/* toolbar */}
            <div className="plp-toolbar d-flex flex-wrap align-items-center justify-content-between gap-3">
              <div className="d-flex align-items-center gap-3">
                {/* mobile open filter */}
                <button
                  className="toolbar-btn d-lg-none"
                  type="button"
                  data-bs-toggle="offcanvas"
                  data-bs-target="#filtersOffcanvas"
                  aria-controls="filtersOffcanvas"
                >
                  Open Filter
                </button>

                <div className="meta">
                  {visibleProducts.length} out of {filteredAndSorted.length} products displayed.
                </div>
              </div>

              <div className="d-flex align-items-center gap-2">
                <span className="meta">Sort</span>
                <select
                  className="form-select toolbar-select w-auto"
                  value={sortOption}
                  onChange={(e) => setSortOption(e.target.value)}
                >
                  <option value="default">Relevance</option>
                  <option value="az">Alphabetical (A–Z)</option>
                  <option value="za">Alphabetical (Z–A)</option>
                  <option value="priceLow">Price (Low to High)</option>
                  <option value="priceHigh">Price (High to Low)</option>
                </select>
              </div>
            </div>

            {/* grid */}
            <div className="mt-4">
              <ProductGrid products={visibleProducts} />
            </div>

            {/* load more */}
            <div className="text-center mt-4">
              <button
                className="toolbar-btn"
                onClick={handleLoadMore}
                disabled={!canLoadMore}
              >
                {canLoadMore ? "Load More" : "All products loaded"}
              </button>
            </div>
          </section>
        </div>

        {/* mobile offcanvas filters */}
        <div
          className="offcanvas offcanvas-start"
          tabIndex="-1"
          id="filtersOffcanvas"
          aria-labelledby="filtersOffcanvasLabel"
        >
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="filtersOffcanvasLabel">
              Filters
            </h5>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="offcanvas"
              aria-label="Close"
            />
          </div>
          <div className="offcanvas-body">
            <Filters
              availableColors={availableColors}
              selectedColors={selectedColors}
              onToggleColor={toggleColor}
              priceMin={priceMin}
              priceMax={priceMax}
              onChangePriceMin={setPriceMin}
              onChangePriceMax={setPriceMax}
              onClear={clearFilters}
            />
          </div>
        </div>
      </main>

      <footer className="plp-footer">
        <div className="container d-flex flex-wrap gap-3">
          <a href="#" onClick={(e) => e.preventDefault()}>
            Terms &amp; Conditions
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Privacy Policy
          </a>
          <a href="#" onClick={(e) => e.preventDefault()}>
            Contact Us
          </a>
        </div>
      </footer>
    </div>
  );
}