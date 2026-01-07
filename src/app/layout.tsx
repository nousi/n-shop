import './globals.css';
import React from 'react';
import Navbar from '@/components/Navbar';
import Providers from './providers';
import { ShoppingBag } from 'lucide-react';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-slate-50">
        <Providers>
          <Navbar />
           <main className="pt-5"> 
            {children}
            </main>
         
        </Providers>
        
         <footer className="bg-white border-t border-slate-200 py-12 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
              <div className="col-span-1 md:col-span-2">
                <div className="flex items-center space-x-2 mb-4">
                  <div className="bg-indigo-600 p-1.5 rounded-lg">
                    <ShoppingBag className="h-5 w-5 text-white" />
                  </div>
                  <span className="text-xl font-bold text-slate-900 tracking-tight">N-Shop</span>
                </div>
                <p className="text-slate-500 max-w-xs">
                  Premium essentials for the modern lifestyle. Quality guaranteed with every purchase.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Shop</h4>
                <ul className="space-y-2 text-sm text-slate-500">
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">All Products</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Categories</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">New Arrivals</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-slate-900 mb-4 uppercase text-xs tracking-widest">Support</h4>
                <ul className="space-y-2 text-sm text-slate-500">
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Contact Us</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">FAQs</a></li>
                  <li><a href="#" className="hover:text-indigo-600 transition-colors">Shipping</a></li>
                </ul>
              </div>
            </div>
            <div className="pt-8 border-t border-slate-100 flex flex-col md:flex-row justify-between items-center text-slate-400 text-xs">
              <p>&copy; {new Date().getFullYear()} N-Shop E-Commerce. All rights reserved.</p>
              <div className="flex space-x-6 mt-4 md:mt-0">
                <a href="#" className="hover:text-indigo-600 transition-colors">Privacy</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Terms</a>
                <a href="#" className="hover:text-indigo-600 transition-colors">Cookies</a>
              </div>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
