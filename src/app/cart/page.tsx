'use client';

import React from 'react';
import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  CreditCard,
  ChevronRight,
  ArrowRight,
  ArrowLeft
} from 'lucide-react';

export default function CartPage() {
  const { cart, removeFromCart, updateQuantity, totalPrice, totalItems } = useCart();

  /* if cart is empty */
  if (cart.length === 0) {
    return (
      <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4 animate-in fade-in zoom-in duration-500">
        <div className="relative mb-10">
          <div className="absolute inset-0 bg-indigo-100 blur-3xl rounded-full opacity-60 animate-pulse"></div>
          <div className="relative bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-2xl animate-bounce duration-[3000ms]">
            <ShoppingBag className="h-24 w-24 text-indigo-500" />
          </div>
        </div>

        <h2 className="text-4xl font-black text-slate-900 mb-4">Your bag is empty</h2>
        <p className="text-slate-500 max-w-sm mb-10 text-lg font-medium">
          Let’s find something amazing for you!
        </p>

        <Link
          href="/"
          className="group bg-indigo-600 text-white px-12 py-5 rounded-[2rem] font-black text-xl hover:bg-indigo-700 transition-all shadow-2xl shadow-indigo-200 hover:-translate-y-1 flex items-center space-x-4 active:scale-95"
        >
          <ArrowLeft className="h-6 w-6 transition-transform group-hover:-translate-x-1" />
          <span>Start Shopping</span>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-12">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tight">Shopping Bag</h1>
          <p className="text-slate-500 mt-2 font-medium">You have {totalItems} items in your cart.</p>
        </div>

        <Link href="/" className="text-sm font-bold text-indigo-600 flex items-center hover:underline">
          Continue Shopping
          <ChevronRight className="h-4 w-4 ml-1" />
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        {/* Items */}
        <div className="lg:col-span-8 space-y-4">
          {cart.map(item => (
            <div
              key={item.id}
              className="bg-white rounded-[2rem] p-6 border border-slate-100 shadow-sm"
            >
              <div className="flex flex-col sm:flex-row items-center sm:space-x-8">
                <Link
                  href={`/product/${item.id}`}
                  className="block w-32 h-32 bg-slate-50 rounded-2xl p-4 mb-4 sm:mb-0"
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                </Link>

                <div className="flex-grow">
                  
                  <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-2 mb-4">
                    <div className="flex-grow max-w-md">
                      <Link
                    href={`/product/${item.id}`}
                    className="text-lg font-black text-slate-900 hover:text-indigo-600"
                  >
                    {item.title}
                  </Link>
                      <p className="text-xs font-black uppercase tracking-widest text-slate-400 mt-1">{item.category}</p>
                    </div>
                    <div className="text-xl font-black text-indigo-600 whitespace-nowrap">
                      ${(item.price * item.quantity).toFixed(2)}
                    </div>
                  </div>
                    




                  <div className="flex items-center justify-between mt-4">
                    <div className="flex items-center bg-slate-50 p-1 rounded-xl">
                      <button onClick={() => updateQuantity(item.id, -1)}
                        className="p-2 hover:bg-white rounded-lg transition-all text-slate-500 hover:text-indigo-600 hover:shadow-sm">
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-12 text-center font-black">{item.quantity}</span>
                      <button onClick={() => updateQuantity(item.id, 1)}>
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>

                    <button onClick={() => removeFromCart(item.id)}>
                      <Trash2 className="h-5 w-5 text-red-500" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="lg:col-span-4">
          <div className="bg-slate-900 text-white p-8 rounded-[2.5rem] shadow-2xl shadow-indigo-100 sticky top-24">
            <h2 className="text-xl font-black mb-8 border-b border-white/10 pb-4">Order Summary</h2>
            
            <div className="space-y-6 mb-8">
              <div className="flex justify-between text-indigo-200">
                <span className="text-sm font-medium">Subtotal</span>
                <span className="font-bold text-white">${totalPrice.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span className="text-sm font-medium">Shipping</span>
                <span className="text-emerald-400 font-black text-xs uppercase tracking-widest">Calculated at next step</span>
              </div>
              <div className="flex justify-between text-indigo-200">
                <span className="text-sm font-medium">Tax</span>
                <span className="font-bold text-white">$0.00</span>
              </div>
              <div className="pt-6 border-t border-white/10 flex justify-between items-end">
                <span className="text-lg font-black">Total Due</span>
                <span className="text-3xl font-black text-indigo-400">${totalPrice.toFixed(2)}</span>
              </div>
            </div>

            <button className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-5 rounded-2xl font-black text-lg transition-all flex items-center justify-center space-x-3 shadow-lg group">
              <CreditCard className="h-6 w-6" />
              <span>Checkout</span>
              <ArrowRight className="h-5 w-5 transition-transform group-hover:translate-x-1" />
            </button>
            
            <div className="mt-10 pt-10 border-t border-white/10">
              <p className="text-[10px] text-indigo-300/50 font-black uppercase tracking-[0.2em] mb-4 text-center">Accepted Payments</p>
              <div className="flex justify-center gap-6 opacity-40 grayscale brightness-200">
                <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-4" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Mastercard-logo.svg" alt="Mastercard" className="h-6" />
                <img src="https://upload.wikimedia.org/wikipedia/commons/b/b5/PayPal.svg" alt="Paypal" className="h-5" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    
  );
}
