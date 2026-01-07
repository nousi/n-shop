'use client';

import React, { useEffect, useState, useMemo } from 'react';
import { fetchProducts, fetchCategories } from '../services/api';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import Link from 'next/link';
import {
  Loader2,
  AlertCircle,
  Zap,
  Sparkles,
  LayoutGrid,
  Filter,
  RotateCcw,
  Star,
  DollarSign,
  PackageCheck,
  ChevronDown,
  ShieldCheck,
  Truck,
  Clock
} from 'lucide-react';

export default function HomePage() {
  // --- State Management ---
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [heroProduct, setHeroProduct] = useState<Product | null>(null);

  // --- Filter State ---
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [minRating, setMinRating] = useState(0);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  // --- Data Fetch ---
  useEffect(() => {
    const loadMarketplaceData = async () => {
      try {
        setLoading(true);
        const [productsData, categoriesData] = await Promise.all([
          fetchProducts(),
          fetchCategories()
        ]);

        setProducts(productsData);
        setCategories(categoriesData);

        if (productsData.length > 0) {
          setHeroProduct(
            productsData[Math.floor(Math.random() * productsData.length)]
          );
        }
      } catch (err) {
        console.error(err);
        setError('Marketplace connectivity issue. Please check your connection.');
      } finally {
        setLoading(false);
      }
    };

    loadMarketplaceData();
  }, []);

  const handleResetFilters = () => {
    setSelectedCategory('all');
    setPriceRange([0, 1000]);
    setMinRating(0);
    setInStockOnly(false);
  };

  const filteredProducts = useMemo(() => {
    return products.filter(p => {
      const matchesCategory =
        selectedCategory === 'all' || p.category === selectedCategory;
      const matchesPrice =
        p.price >= priceRange[0] && p.price <= priceRange[1];
      const matchesRating = p.rating.rate >= minRating;
      const isAvailable = inStockOnly ? p.id % 2 === 0 : true;

      return (
        matchesCategory &&
        matchesPrice &&
        matchesRating &&
        isAvailable
      );
    });
  }, [products, selectedCategory, priceRange, minRating, inStockOnly]);

  /* ---------- Loading ---------- */
  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="h-12 w-12 text-indigo-600 animate-spin" />
        <p className="mt-6 text-slate-500 font-bold tracking-widest text-sm uppercase">
          Synchronizing Catalog...
        </p>
      </div>
    );
  }

  /* ---------- Error ---------- */
  if (error) {
    return (
      <div className="max-w-md mx-auto my-20 p-8 bg-white rounded-[2rem] border border-red-100 shadow-2xl text-center">
        <AlertCircle className="h-8 w-8 text-red-500 mx-auto mb-4" />
        <h2 className="text-xl font-black mb-2">Sync Error</h2>
        <p className="text-slate-600 mb-6">{error}</p>
        <button
          onClick={() => window.location.reload()}
          className="w-full py-4 bg-red-600 text-white rounded-2xl font-black"
        >
          Retry Connection
        </button>
      </div>
    );
  }
type FeatureProps = {
  icon: React.ElementType;
  title: string;
  subtitle: string;
};

function Feature({ icon: Icon, title, subtitle }: FeatureProps) {
  return (
    <div className="flex flex-col items-center text-center">
      <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center mb-4">
        <Icon className="h-6 w-6 text-indigo-600" />
      </div>
      <h4 className="font-black text-slate-900 text-sm">{title}</h4>
      <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-1">
        {subtitle}
      </p>
    </div>
  );
}

  return (
  <div className="bg-slate-50">
    {/* ================= HERO (full width) ================= */}
      <section className="relative min-h-[500px] lg:min-h-[720px] flex items-center overflow-hidden bg-white -mx-4 px-4 sm:-mx-8 sm:px-8">
        <div className="container mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 relative z-10">
          
          {/* Hero: Textual Content */}
          <div className="flex flex-col justify-center space-y-8 py-12 lg:py-0">
            <h1 className="text-6xl md:text-[5.5rem] font-[900] text-[#111] leading-[1] tracking-tight">
              Find, pick, <br />
              and buy—<br />
              <span className="text-indigo-600">quick and <br /> easy!</span>
            </h1>
            <p className="text-slate-500 text-xl md:text-2xl max-w-lg leading-relaxed font-medium">
              Streamline your shopping experience with our effortless discovery process.
            </p>
            <div>
              <button 
                onClick={() => document.getElementById('marketplace-anchor')?.scrollIntoView({ behavior: 'smooth' })}
                className="bg-indigo-600 text-white px-12 py-5 rounded-full font-black text-lg hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-100 hover:shadow-indigo-300 transform hover:-translate-y-1 active:scale-95"
              >
                Explore Store
              </button>
            </div>
          </div>

          {/* Hero: Visual Asset Section */}
          <div className="relative h-[400px] lg:h-full flex items-center justify-center">
            {/* The signature "CarHub" Blue Geometric Slant */}
            <div className="absolute right-[-15%] top-[-5%] w-[130%] h-[110%] bg-indigo-600 rounded-[6rem] rotate-[20deg] lg:rotate-[30deg] transform translate-x-[20%] lg:translate-x-[25%] transition-all duration-1000 ease-out"></div>
            
            {/* Featured Dynamic Product from API */}
            <div className="relative z-20 w-full max-w-md lg:max-w-2xl animate-in zoom-in slide-in-from-right-20 duration-1000 delay-200">
              {heroProduct && (
                <>
                  
<Link
  href={`/product/${heroProduct.id}`}
  className="group relative"
>
  <img
    src={heroProduct.image}
    alt={heroProduct.title}
    className="
      max-h-[420px] object-contain
      drop-shadow-2xl
      transition-all duration-700 ease-out
      group-hover:scale-105
      group-hover:-translate-y-2
    "
  />
</Link>

                  
                  {/* Info Badge for Visual Interest */}
                  <div className="absolute -bottom-8 -left-4 lg:-left-12 bg-white p-6 rounded-[2rem] shadow-2xl border border-slate-100 hidden sm:block animate-in slide-in-from-left-20 duration-1000 delay-500">
                    <div className="flex items-center space-x-4">
                      <div className="w-14 h-14 bg-indigo-50 rounded-2xl flex items-center justify-center">
                        <Sparkles className="h-7 w-7 text-indigo-600" />
                      </div>
                      <div>
                        <p className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Recommended !</p>
                        <p className="text-xl font-black text-slate-900 truncate max-w-[200px]">{heroProduct.title}</p>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
      
    {/* ================= MAIN CONTENT ================= */}
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-24 space-y-24">
      {/* FEATURES */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-10bg-white rounded-[3rem] p-10 border border-slate-100 shadow-sm">
        <Feature icon={Truck} title="Fast Delivery" subtitle="Global Express" />
        <Feature icon={ShieldCheck} title="Secure Payment" subtitle="Protected" />
        <Feature icon={Clock} title="24/7 Support" subtitle="Always Online" />
        <Feature icon={PackageCheck} title="Easy Returns" subtitle="30 Days" />
      </div>

      {/* CATEGORY BAR */}
<div className="sticky top-[64px] z-40 bg-slate-50">
  <div className="border-b border-slate-200/60">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">

      <div
        className="
          flex gap-3
          overflow-x-auto no-scrollbar
          sm:justify-center sm:overflow-visible
        "
      >
        <button
          onClick={() => setSelectedCategory('all')}
          className={`flex-shrink-0 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition
            ${selectedCategory === 'all'
              ? 'bg-indigo-600 text-white'
              : 'bg-white border border-slate-200 text-slate-500 hover:border-indigo-500 hover:text-indigo-600'
            }`}
        >
          All Collections
        </button>

        {categories.map(category => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`flex-shrink-0 px-6 py-2 rounded-full text-xs font-black uppercase tracking-widest transition
              ${selectedCategory === category
                ? 'bg-indigo-600 text-white'
                : 'bg-white border border-slate-200 text-slate-500 hover:border-indigo-500 hover:text-indigo-600'
              }`}
          >
            {category}
          </button>
        ))}
      </div>

    </div>
  </div>
</div>





{/* LIST HEADER */}
<div className="flex items-center justify-between mb-10">
  <div>
    <div className="flex items-center gap-2 text-indigo-600 text-[10px] font-black uppercase tracking-widest mb-2">
      ⚡ Live Marketplace
    </div>
    <h2 className="text-4xl font-black text-slate-900">
      The Complete Collection
    </h2>
  </div>

  <div className="flex items-center gap-2 bg-white px-5 py-3 rounded-2xl border border-slate-100 shadow-sm">
    <span className="text-sm font-black text-slate-900">
      {filteredProducts.length}
    </span>
    <span className="text-[10px] uppercase tracking-widest font-bold text-slate-400">
      Items Found
    </span>
  </div>
</div>

      {/* MAIN CONTENT */}
      
<div className="flex flex-col lg:flex-row gap-12">
  {/* MOBILE FILTER TOGGLE */}
<div className="lg:hidden mb-8">
  <button
    onClick={() => setShowFiltersMobile(prev => !prev)}
    className="
      w-full flex items-center justify-between
      px-6 py-4 rounded-2xl
      bg-white border border-slate-200
      font-black uppercase tracking-widest text-xs
      shadow-sm
    "
  >
    <div className="flex items-center gap-3 text-indigo-600">
      <Filter className="h-5 w-5" />
      <span>Refine Results</span>
    </div>

    <ChevronDown
      className={`h-5 w-5 transition-transform ${
        showFiltersMobile ? 'rotate-180' : ''
      }`}
    />
  </button>
</div>
  {/* FILTER SIDEBAR */}

<aside
  className={`
    w-full lg:w-80 flex-shrink-0
    ${showFiltersMobile ? 'block' : 'hidden'}
    lg:block
    lg:sticky lg:top-32 h-fit
  `}
>  <div className="space-y-8">

    {/* PRICE THRESHOLD */}
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Price Threshold
        </h3>
        <span className="text-indigo-600 font-black">$</span>
      </div>

      <div className="flex gap-3 mb-4">
        <input
          type="number"
          value={priceRange[0]}
          onChange={e => setPriceRange([+e.target.value, priceRange[1]])}
          className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm font-black"
        />
        <input
          type="number"
          value={priceRange[1]}
          onChange={e => setPriceRange([priceRange[0], +e.target.value])}
          className="w-full px-4 py-3 bg-slate-50 rounded-xl text-sm font-black"
        />
      </div>

      <input
        type="range"
        min={0}
        max={1000}
        value={priceRange[1]}
        onChange={e => setPriceRange([priceRange[0], +e.target.value])}
        className="w-full accent-indigo-600"
      />
    </div>

    {/* MIN RATING */}
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-400">
          Min. Rating
        </h3>
        ⭐
      </div>

      {[4, 3, 2].map(r => (
        <button
          key={r}
          onClick={() => setMinRating(r === minRating ? 0 : r)}
          className={`flex items-center justify-between w-full p-3 rounded-xl text-sm font-bold transition
            ${minRating === r
              ? 'bg-indigo-50 text-indigo-600'
              : 'hover:bg-slate-50 text-slate-500'
            }`}
        >
          <span>{'⭐'.repeat(r)} & Up</span>
          <span className={`w-2 h-2 rounded-full ${
            minRating === r ? 'bg-indigo-600' : 'bg-slate-300'
          }`} />
        </button>
      ))}
    </div>

    {/* IN STOCK */}
    <div className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm">
      <label className="flex items-center justify-between cursor-pointer">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-50 rounded-xl flex items-center justify-center">
            📦
          </div>
          <span className="text-sm font-black uppercase tracking-widest">
            In Stock Only
          </span>
        </div>
        <input
          type="checkbox"
          checked={inStockOnly}
          onChange={e => setInStockOnly(e.target.checked)}
          className="w-5 h-5 accent-indigo-600"
        />
      </label>
    </div>

    {/* RESET */}
    <button
      onClick={handleResetFilters}
      className="w-full py-4 bg-slate-300 rounded-[2rem] text-[10px] font-black uppercase tracking-widest hover:bg-slate-200"
    >
      Reset Filters
    </button>

  </div>
</aside>  

  {/* PRODUCT GRID */}
  <div className="flex-1 animate-in fade-in slide-in-from-bottom-6 duration-700">

  <div className="flex-1 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-10">
    {filteredProducts.map(product => (
      <ProductCard key={product.id} product={product} />
    ))}
  </div>
</div>

</div>

    </div>
  </div>
);

}
