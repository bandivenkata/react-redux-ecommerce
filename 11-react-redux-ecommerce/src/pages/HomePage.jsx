import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { fetchProducts, setCategory, setSearchQuery,
         selectFilteredProducts, selectCategories } from '../store/productsSlice';
import ProductCard from '../components/ProductCard';

const HomePage = () => {
  const dispatch = useDispatch();
  const products  = useSelector(selectFilteredProducts);
  const categories = useSelector(selectCategories);
  const { loading, error, selectedCategory, searchQuery } = useSelector(s => s.products);

  useEffect(() => { dispatch(fetchProducts()); }, [dispatch]);

  return (
    <div className="home-page">
      <div className="home-hero">
        <h1>Find Your Perfect Product</h1>
        <p>Quality electronics & furniture for every workspace</p>
      </div>

      <div className="filters-bar">
        <input
          type="text"
          className="search-input"
          placeholder="🔍 Search products..."
          value={searchQuery}
          onChange={e => dispatch(setSearchQuery(e.target.value))}
        />
        <div className="category-filters">
          {categories.map(cat => (
            <button
              key={cat}
              className={`category-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => dispatch(setCategory(cat))}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {loading && <div className="loading">Loading products...</div>}
      {error   && <div className="error">Error: {error}</div>}

      {!loading && (
        <>
          <p className="results-count">{products.length} products found</p>
          <div className="products-grid">
            {products.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </>
      )}
    </div>
  );
};
export default HomePage;
