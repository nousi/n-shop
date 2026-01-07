'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { fetchProductById } from '@/services/api';
import { Product } from '@/types';
import { useCart } from '@/context/CartContext';
import {
  Loader2,
  ArrowLeft,
  Star,
  ShoppingCart,
  ShieldCheck,
  Truck,
  Undo2,
  CheckCircle2,
  Share2,
  Heart,
  Minus,
  Plus,
  ChevronRight,
  Home
} from 'lucide-react';

export default function ProductPage() {
  const params = useParams();
  const id = params?.id as string;
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [added, setAdded] = useState(false);
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!id) return;

    const load = async () => {
      try {
        const data = await fetchProductById(id);
        setProduct(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [id]);

  const onAddToCart = () => {
    if (!product) return;

    addToCart(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  const handleQuantityChange = (delta: number) => {
    setQuantity(prev => Math.max(1, prev + delta));
  };

  /* ---------------- Loading ---------------- */
  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader2 className="h-10 w-10 text-indigo-600 animate-spin" />
      </div>
    );
  }

  /* ---------------- Not Found ---------------- */
  if (!product) {
    return (
      <div className="text-center py-20">
        <h2 className="text-2xl font-bold mb-4 text-slate-900">
          Item not found
        </h2>
        <Link
          href="/"
          className="text-indigo-600 font-bold hover:underline"
        >
          Back to Marketplace
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      {/* Breadcrumb */}
      <nav className="flex items-center space-x-2 text-[10px] font-black uppercase tracking-[0.2em] text-slate-400 mb-6 whitespace-nowrap">
        <Link href="/" className="flex items-center hover:text-indigo-600">
          <Home className="h-3 w-3 mr-1" />
          Home
        </Link>
        <ChevronRight className="h-3 w-3 opacity-30" />
        <Link href="/" className="hover:text-indigo-600">
          Marketplace
        </Link>
        <ChevronRight className="h-3 w-3 opacity-30" />
        <span className="opacity-60 truncate max-w-[150px]">
          {product.category}
        </span>
        <ChevronRight className="h-3 w-3 opacity-30" />
        <span className="text-indigo-600 truncate max-w-[200px]">
          {product.title}
        </span>
      </nav>

      <div className="flex items-center justify-between mb-8">
        <button
          onClick={() => router.push('/')}
          className="flex items-center text-sm font-bold text-slate-500 hover:text-indigo-600 group"
        >
          <ArrowLeft className="h-4 w-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Back to Marketplace
        </button>

        <div className="flex space-x-2">
          <button className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-50">
            <Share2 className="h-5 w-5" />
          </button>
          <button className="p-2.5 rounded-xl border border-slate-200 text-slate-400 hover:bg-slate-50">
            <Heart className="h-5 w-5" />
          </button>
        </div>
      </div>
<div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
        {/* Left: Media */}
        <div className="relative group">
          <div className="bg-white rounded-[3rem] p-12 lg:p-20 border border-slate-100 shadow-2xl shadow-slate-100 flex items-center justify-center min-h-[500px] overflow-hidden">
            <img
              src={product.image}
              alt={product.title}
              className="w-full max-h-[400px] object-contain transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute top-8 left-8">
              <span className="px-4 py-1.5 rounded-full text-[10px] font-black uppercase tracking-widest bg-slate-900 text-white shadow-lg">
                {product.category}
              </span>
            </div>
          </div>
        </div>

        {/* Right: Details */}
        <div className="flex flex-col">
          <div className="flex items-center space-x-2 mb-6">
            <div className="flex text-yellow-400">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`h-4 w-4 ${i < Math.floor(product.rating.rate) ? 'fill-current' : 'opacity-30'}`} 
                />
              ))}
            </div>
            <span className="text-sm font-bold text-slate-900">{product.rating.rate}</span>
            <span className="text-sm text-slate-400">({product.rating.count} reviews)</span>
          </div>

          <h1 className="text-4xl font-black text-slate-900 mb-6 leading-tight">
            {product.title}
          </h1>

          <div className="flex items-baseline space-x-3 mb-10">
            <span className="text-5xl font-black text-indigo-600">${product.price.toFixed(2)}</span>
            <span className="text-slate-400 line-through text-lg">${(product.price * 1.25).toFixed(2)}</span>
          </div>

          <div className="bg-slate-100/50 rounded-2xl p-6 mb-10">
            <h3 className="text-xs font-black uppercase tracking-widest text-slate-400 mb-3">About this item</h3>
            <p className="text-slate-600 leading-relaxed text-lg">
              {product.description}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
            <div className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col items-center text-center">
              <Truck className="h-6 w-6 text-indigo-600 mb-2" />
              <span className="text-xs font-bold text-slate-900">Fast Delivery</span>
              <span className="text-[10px] text-slate-400 uppercase">2-3 Days</span>
            </div>
            <div className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col items-center text-center">
              <Undo2 className="h-6 w-6 text-indigo-600 mb-2" />
              <span className="text-xs font-bold text-slate-900">Free Returns</span>
              <span className="text-[10px] text-slate-400 uppercase">30 Days</span>
            </div>
            <div className="p-4 bg-white border border-slate-100 rounded-2xl flex flex-col items-center text-center">
              <ShieldCheck className="h-6 w-6 text-indigo-600 mb-2" />
              <span className="text-xs font-bold text-slate-900">Certified</span>
              <span className="text-[10px] text-slate-400 uppercase">100% Original</span>
            </div>
          </div>

          {/* Quantity and Add to Cart Section */}
          <div className="mt-auto space-y-6">
            <div className="flex flex-col space-y-3">
              <h3 className="text-xs font-black uppercase tracking-widest text-slate-400">Quantity</h3>
              <div className="flex items-center bg-slate-100 w-fit p-1 rounded-2xl border border-slate-200">
                <button
                  onClick={() => handleQuantityChange(-1)}
                  className="p-3 hover:bg-white rounded-xl transition-all text-slate-500 hover:text-indigo-600 hover:shadow-sm"
                >
                  <Minus className="h-5 w-5" />
                </button>
                <span className="w-16 text-center font-black text-slate-900 text-lg">{quantity}</span>
                <button
                  onClick={() => handleQuantityChange(1)}
                  className="p-3 hover:bg-white rounded-xl transition-all text-slate-500 hover:text-indigo-600 hover:shadow-sm"
                >
                  <Plus className="h-5 w-5" />
                </button>
              </div>
            </div>

            <button
              onClick={onAddToCart}
              disabled={added}
              className={`w-full py-5 rounded-2xl font-black text-lg flex items-center justify-center space-x-3 transition-all transform active:scale-95 shadow-xl ${
                added 
                ? 'bg-green-600 text-white shadow-green-100' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-indigo-100'
              }`}
            >
              {added ? (
                <>
                  <CheckCircle2 className="h-6 w-6" />
                  <span>Added to Cart</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="h-6 w-6" />
                  <span>Add to Cart</span>
                </>
              )}
            </button>
            <p className="text-center text-[10px] text-slate-400 font-bold uppercase tracking-widest">
              Secured by N-Payments • Worldwide Shipping Available
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
