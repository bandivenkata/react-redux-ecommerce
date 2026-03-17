import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Mock product catalog
const MOCK_PRODUCTS = [
  { id: 1, name: 'MacBook Pro 16"',       price: 2499.99, category: 'Electronics', rating: 4.8, stock: 12, image: '💻', description: 'Apple M3 Pro chip, 18GB RAM, 512GB SSD' },
  { id: 2, name: 'Sony WH-1000XM5',       price: 349.99,  category: 'Electronics', rating: 4.7, stock: 30, image: '🎧', description: 'Industry-leading noise cancelling headphones' },
  { id: 3, name: 'iPhone 15 Pro',         price: 1199.99, category: 'Electronics', rating: 4.9, stock: 20, image: '📱', description: 'Titanium design with A17 Pro chip' },
  { id: 4, name: 'Standing Desk',         price: 599.99,  category: 'Furniture',   rating: 4.5, stock: 8,  image: '🪑', description: 'Electric height-adjustable desk 60"x30"' },
  { id: 5, name: 'Mechanical Keyboard',   price: 149.99,  category: 'Electronics', rating: 4.6, stock: 25, image: '⌨️', description: 'Tactile switches, RGB backlight, TKL layout' },
  { id: 6, name: 'LG 4K Monitor 27"',     price: 449.99,  category: 'Electronics', rating: 4.7, stock: 15, image: '🖥️', description: 'IPS panel, 144Hz, USB-C, HDR10' },
  { id: 7, name: 'Ergonomic Chair',       price: 399.99,  category: 'Furniture',   rating: 4.4, stock: 10, image: '🛋️', description: 'Lumbar support, adjustable armrests' },
  { id: 8, name: 'iPad Air 5',            price: 749.99,  category: 'Electronics', rating: 4.8, stock: 18, image: '📲', description: 'M1 chip, 10.9" Liquid Retina, WiFi 6' },
  { id: 9, name: 'Webcam 4K',             price: 99.99,   category: 'Electronics', rating: 4.3, stock: 40, image: '📷', description: 'Auto-focus, HDR, works with all platforms' },
  { id: 10, name: 'Desk Lamp LED',        price: 49.99,   category: 'Furniture',   rating: 4.5, stock: 50, image: '💡', description: 'Touch-dimming, USB charging port, 5 color temps' },
  { id: 11, name: 'Wireless Mouse',       price: 79.99,   category: 'Electronics', rating: 4.6, stock: 35, image: '🖱️', description: 'Ergonomic, 3-device Bluetooth, USB-C' },
  { id: 12, name: 'Cable Management Kit', price: 29.99,   category: 'Accessories', rating: 4.2, stock: 60, image: '🔌', description: 'Under desk organizer with clips and ties' },
];

export const fetchProducts = createAsyncThunk('products/fetchAll', async () => {
  await new Promise(resolve => setTimeout(resolve, 500)); // Simulate API delay
  return MOCK_PRODUCTS;
});

const productsSlice = createSlice({
  name: 'products',
  initialState: { items: [], loading: false, error: null, selectedCategory: 'All', searchQuery: '' },
  reducers: {
    setCategory(state, action) { state.selectedCategory = action.payload; },
    setSearchQuery(state, action) { state.searchQuery = action.payload; },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchProducts.pending, state => { state.loading = true; })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export const { setCategory, setSearchQuery } = productsSlice.actions;
export default productsSlice.reducer;

export const selectFilteredProducts = state => {
  const { items, selectedCategory, searchQuery } = state.products;
  return items.filter(p => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch   = p.name.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });
};

export const selectCategories = state => {
  const cats = [...new Set(state.products.items.map(p => p.category))];
  return ['All', ...cats];
};
