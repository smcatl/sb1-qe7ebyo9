import React, { useState, useEffect } from 'react';
import { Search, Filter, Wifi, Signal, Network, Star, Award, Truck, Clock } from 'lucide-react';
import { storeApi, Product } from '../lib/store';
import { toast } from 'react-hot-toast';

function StorePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [featuredProducts, setFeaturedProducts] = useState<{
    router?: Product;
    switch?: Product;
    access_point?: Product;
  }>({});
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [priceRange, setPriceRange] = useState({ min: '', max: '' });
  const [availableSpecs, setAvailableSpecs] = useState<string[]>([]);
  const [selectedSpecs, setSelectedSpecs] = useState<Record<string, any>>({});

  useEffect(() => {
    loadProducts();
    loadFeaturedProducts();

    // Subscribe to real-time updates
    const unsubscribe = storeApi.subscribeToProducts((updatedProducts) => {
      setProducts(updatedProducts);
      loadFeaturedProducts(); // Reload featured products when changes occur
    });

    return () => {
      unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (selectedType) {
      loadSpecs();
    }
  }, [selectedType]);

  const loadProducts = async () => {
    try {
      const data = await storeApi.getProducts({
        type: selectedType as any || undefined,
        search: searchTerm || undefined,
        minPrice: priceRange.min ? parseInt(priceRange.min) : undefined,
        maxPrice: priceRange.max ? parseInt(priceRange.max) : undefined,
        specs: Object.keys(selectedSpecs).length > 0 ? selectedSpecs : undefined
      });
      setProducts(data);
    } catch (error) {
      console.error('Error loading products:', error);
      toast.error('Failed to load products');
    } finally {
      setLoading(false);
    }
  };

  const loadFeaturedProducts = async () => {
    try {
      const featured = await storeApi.getFeaturedProducts();
      setFeaturedProducts(featured);
    } catch (error) {
      console.error('Error loading featured products:', error);
    }
  };

  const loadSpecs = async () => {
    if (!selectedType) return;
    try {
      const specs = await storeApi.getProductSpecs(selectedType);
      setAvailableSpecs(specs);
    } catch (error) {
      console.error('Error loading specs:', error);
    }
  };

  const handleSearch = () => {
    setLoading(true);
    loadProducts();
  };

  const handleSpecChange = (spec: string, value: any) => {
    setSelectedSpecs(prev => ({
      ...prev,
      [spec]: value
    }));
  };

  const getProductIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'router':
        return <Signal className="h-6 w-6 text-blue-500" />;
      case 'switch':
        return <Network className="h-6 w-6 text-purple-500" />;
      case 'access_point':
        return <Wifi className="h-6 w-6 text-green-500" />;
      default:
        return <Signal className="h-6 w-6 text-gray-500" />;
    }
  };

  return (
    <div className="container mx-auto px-6 py-16">
      {/* Header */}
      <div className="mb-12">
        <h1 className="text-4xl font-bold mb-4">Network Equipment Store</h1>
        <p className="text-gray-400 text-lg">
          Professional-grade networking equipment for your infrastructure needs
        </p>
      </div>

      {/* Premium Hardware Coming Soon Banner */}
      <div className="bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-lg p-8 mb-12 border border-blue-500/20">
        <div className="flex items-center justify-center mb-4">
          <Truck className="h-8 w-8 text-blue-400 mr-3" />
          <h2 className="text-2xl font-bold text-blue-400">Premium Hardware Coming Soon</h2>
        </div>
        <p className="text-lg text-gray-300 text-center mb-6">
          Premium hardware device options for your own deployments coming to our store soon from top tier manufacturers
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-[#1a1a1a]/50 p-4 rounded-lg text-center">
            <Signal className="h-8 w-8 text-blue-500 mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Enterprise Routers</h3>
            <p className="text-sm text-gray-400">High-performance routing solutions</p>
          </div>
          <div className="bg-[#1a1a1a]/50 p-4 rounded-lg text-center">
            <Wifi className="h-8 w-8 text-green-500 mx-auto mb-2" />
            <h3 className="font-semibold mb-1">6G Access Points</h3>
            <p className="text-sm text-gray-400">Next-generation wireless technology</p>
          </div>
          <div className="bg-[#1a1a1a]/50 p-4 rounded-lg text-center">
            <Network className="h-8 w-8 text-purple-500 mx-auto mb-2" />
            <h3 className="font-semibold mb-1">Managed Switches</h3>
            <p className="text-sm text-gray-400">Advanced network management</p>
          </div>
        </div>
        <div className="flex items-center justify-center mt-6">
          <Clock className="h-5 w-5 text-yellow-500 mr-2" />
          <span className="text-yellow-500 font-medium">Expected Launch: Q3 2025</span>
        </div>
      </div>

      {/* Featured Products */}
      {Object.keys(featuredProducts).length > 0 && (
        <div className="mb-12">
          <div className="flex items-center mb-6">
            <Award className="h-6 w-6 text-yellow-500 mr-2" />
            <h2 className="text-2xl font-bold">Featured Products</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredProducts.router && (
              <div className="bg-gradient-to-br from-blue-500/10 to-blue-500/5 rounded-lg overflow-hidden border border-blue-500/20">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Signal className="h-8 w-8 text-blue-500" />
                    <span className="text-sm text-blue-400">Featured Router</span>
                  </div>
                  <img
                    src={featuredProducts.router.image_url}
                    alt={featuredProducts.router.name}
                    className="w-full h-48 object-contain mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">{featuredProducts.router.name}</h3>
                  <p className="text-gray-400 mb-4">{featuredProducts.router.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-blue-500">
                      ${featuredProducts.router.price}
                    </p>
                    <a
                      href={featuredProducts.router.product_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            )}

            {featuredProducts.switch && (
              <div className="bg-gradient-to-br from-purple-500/10 to-purple-500/5 rounded-lg overflow-hidden border border-purple-500/20">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Network className="h-8 w-8 text-purple-500" />
                    <span className="text-sm text-purple-400">Featured Switch</span>
                  </div>
                  <img
                    src={featuredProducts.switch.image_url}
                    alt={featuredProducts.switch.name}
                    className="w-full h-48 object-contain mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">{featuredProducts.switch.name}</h3>
                  <p className="text-gray-400 mb-4">{featuredProducts.switch.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-purple-500">
                      ${featuredProducts.switch.price}
                    </p>
                    <a
                      href={featuredProducts.switch.product_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded-lg"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            )}

            {featuredProducts.access_point && (
              <div className="bg-gradient-to-br from-green-500/10 to-green-500/5 rounded-lg overflow-hidden border border-green-500/20">
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <Wifi className="h-8 w-8 text-green-500" />
                    <span className="text-sm text-green-400">Featured Access Point</span>
                  </div>
                  <img
                    src={featuredProducts.access_point.image_url}
                    alt={featuredProducts.access_point.name}
                    className="w-full h-48 object-contain mb-4"
                  />
                  <h3 className="text-xl font-semibold mb-2">{featuredProducts.access_point.name}</h3>
                  <p className="text-gray-400 mb-4">{featuredProducts.access_point.description}</p>
                  <div className="flex items-center justify-between">
                    <p className="text-2xl font-bold text-green-500">
                      ${featuredProducts.access_point.price}
                    </p>
                    <a
                      href={featuredProducts.access_point.product_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-lg"
                    >
                      Learn More
                    </a>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Filters */}
      <div className="bg-[#1a1a1a] p-6 rounded-lg mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-gray-400 mb-1">Search</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Search products..."
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
            >
              <option value="">All Types</option>
              <option value="router">Routers</option>
              <option value="switch">Switches</option>
              <option value="access_point">Access Points</option>
            </select>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">Price Range</label>
            <div className="flex space-x-2">
              <input
                type="number"
                value={priceRange.min}
                onChange={(e) => setPriceRange(prev => ({ ...prev, min: e.target.value }))}
                className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Min"
              />
              <input
                type="number"
                value={priceRange.max}
                onChange={(e) => setPriceRange(prev => ({ ...prev, max: e.target.value }))}
                className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Max"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm text-gray-400 mb-1">&nbsp;</label>
            <button
              onClick={handleSearch}
              className="w-full bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg flex items-center justify-center"
            >
              <Filter className="h-4 w-4 mr-2" />
              Apply Filters
            </button>
          </div>
        </div>

        {/* Specs Filters */}
        {selectedType && availableSpecs.length > 0 && (
          <div className="mt-4 pt-4 border-t border-[#2a2a2a]">
            <h3 className="text-lg font-semibold mb-3">Specifications</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {availableSpecs.map(spec => (
                <div key={spec}>
                  <label className="block text-sm text-gray-400 mb-1">
                    {spec.split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ')}
                  </label>
                  <input
                    type="text"
                    value={selectedSpecs[spec] || ''}
                    onChange={(e) => handleSpecChange(spec, e.target.value)}
                    className="w-full px-4 py-2 bg-[#2a2a2a] border border-[#3a3a3a] rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Product Grid */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-400">Loading products...</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {products.map(product => (
            <div key={product.id} className="bg-[#1a1a1a] rounded-lg overflow-hidden hover:bg-[#2a2a2a] transition-colors">
              <img
                src={product.image_url}
                alt={product.name}
                className="w-full h-48 object-cover"
              />
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  {getProductIcon(product.type)}
                  <span className="text-sm text-gray-400">{product.type}</span>
                </div>
                <h3 className="text-lg font-semibold mb-2">{product.name}</h3>
                <p className="text-sm text-gray-400 mb-4">{product.description}</p>
                <p className="text-2xl font-bold text-blue-500">
                  ${product.price}
                </p>
                <a
                  href={product.product_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 block bg-blue-600 hover:bg-blue-700 text-center py-2 rounded-lg"
                >
                  Learn More
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-400">No products found matching your criteria.</p>
        </div>
      )}
    </div>
  );
}

export default StorePage;