import Link from "next/link";
import { Trash2, Minus, Plus, ShieldCheck, ArrowRight } from "lucide-react";
import { ProductCard } from "@/components/shared/ProductCard";

export default function CartPage() {
  const cartItems = [
    {
      id: "p1",
      title: "Able Pro Admin Template - Next.js Full Stack",
      price: 49.00,
      license: "Personal License",
      imageUrl: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=200&auto=format&fit=crop"
    },
    {
      id: "p2",
      title: "Premium Line Icon Set - 2000+ Icons",
      price: 24.00,
      license: "Commercial License",
      imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=200&auto=format&fit=crop"
    }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price, 0);

  return (
    <div className="w-full py-12 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-foreground mb-8">Shopping Cart</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Left - Cart Items */}
        <div className="lg:col-span-2">
          <div className="bg-background border border-border rounded-2xl overflow-hidden mb-8">
            <div className="p-6 border-b border-border bg-light-bg flex items-center justify-between">
              <h2 className="font-bold text-lg text-foreground">Items in your cart ({cartItems.length})</h2>
              <button className="text-sm font-medium text-muted hover:text-error transition-colors">Clear cart</button>
            </div>
            
            <div className="divide-y divide-border">
              {cartItems.map((item) => (
                <div key={item.id} className="p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                  <div className="w-24 h-24 shrink-0 rounded-xl overflow-hidden border border-border bg-light-bg">
                    <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-1">
                    <Link href={`/product/${item.id}`} className="font-bold text-foreground hover:text-primary transition-colors text-lg mb-1 block line-clamp-1">
                      {item.title}
                    </Link>
                    <span className="text-sm text-muted block mb-3">{item.license}</span>
                    
                    <div className="flex items-center gap-4">
                      <div className="flex items-center border border-border rounded-lg bg-background">
                        <button className="p-2 text-muted hover:text-foreground transition-colors"><Minus className="w-4 h-4" /></button>
                        <span className="w-8 text-center text-sm font-bold text-foreground">1</span>
                        <button className="p-2 text-muted hover:text-foreground transition-colors"><Plus className="w-4 h-4" /></button>
                      </div>
                      <button className="flex items-center gap-1.5 text-sm font-medium text-muted hover:text-error transition-colors">
                        <Trash2 className="w-4 h-4" /> Remove
                      </button>
                    </div>
                  </div>
                  
                  <div className="sm:text-right w-full sm:w-auto mt-4 sm:mt-0 flex sm:block items-center justify-between">
                    <span className="text-sm text-muted sm:hidden">Price</span>
                    <span className="text-xl font-extrabold text-foreground">${item.price.toFixed(2)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        {/* Right - Order Summary */}
        <div className="flex flex-col gap-8">
          <div className="bg-background border border-border rounded-2xl p-6">
            <h2 className="font-bold text-xl text-foreground mb-6">Order Summary</h2>
            
            <div className="space-y-4 text-sm mb-6 pb-6 border-b border-border">
              <div className="flex justify-between">
                <span className="text-muted">Subtotal</span>
                <span className="font-medium text-foreground">${subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Discount</span>
                <span className="font-medium text-success">-$0.00</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted">Tax (Calculated at checkout)</span>
                <span className="font-medium text-foreground">$0.00</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center mb-6">
              <span className="text-lg font-bold text-foreground">Total</span>
              <span className="text-2xl font-extrabold text-foreground">${subtotal.toFixed(2)}</span>
            </div>
            
            <div className="mb-6">
              <div className="flex gap-2">
                <input type="text" placeholder="Coupon code" className="flex-1 px-4 py-2.5 rounded-xl border border-border bg-light-bg text-sm focus:outline-none focus:border-primary" />
                <button className="px-4 py-2.5 rounded-xl bg-secondary text-white text-sm font-medium hover:bg-secondary/90 transition-colors">Apply</button>
              </div>
            </div>
            
            <Link href="/checkout" className="w-full h-14 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/90 shadow-sm transition-colors flex items-center justify-center gap-2 mb-4">
              Proceed to checkout <ArrowRight className="w-5 h-5" />
            </Link>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted">
              <ShieldCheck className="w-4 h-4 text-success" /> Secure encrypted checkout
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
