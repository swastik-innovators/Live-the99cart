"use client";

import { useState } from "react";
import { ShoppingBag, Search, FileText, CheckCircle, ArrowRight, Eye, X, Printer } from "lucide-react";

interface OrderItem {
  id: string;
  date: string;
  items: { name: string; price: number; quantity: number }[];
  licenseType: string;
  paymentMethod: string;
  total: number;
  status: "Completed" | "Processing" | "Refunded";
}

export default function CustomerOrdersPage() {
  const [search, setSearch] = useState("");
  const [selectedOrder, setSelectedOrder] = useState<OrderItem | null>(null);

  const orders: OrderItem[] = [
    {
      id: "ORD-84921",
      date: "Oct 12, 2025",
      items: [
        { name: "Able Pro Admin Template", price: 49, quantity: 1 }
      ],
      licenseType: "Single Use License",
      paymentMethod: "Visa ending in 4242",
      total: 49,
      status: "Completed",
    },
    {
      id: "ORD-84922",
      date: "Nov 02, 2025",
      items: [
        { name: "SaaS Landing Page Kit", price: 29, quantity: 1 }
      ],
      licenseType: "Commercial License",
      paymentMethod: "PayPal (john@example.com)",
      total: 29,
      status: "Completed",
    },
    {
      id: "ORD-84923",
      date: "Jan 18, 2026",
      items: [
        { name: "Premium Fintech Icon Set", price: 19, quantity: 1 }
      ],
      licenseType: "Personal License",
      paymentMethod: "Mastercard ending in 8812",
      total: 19,
      status: "Completed",
    },
  ];

  const filtered = orders.filter((item) =>
    item.id.toLowerCase().includes(search.toLowerCase()) ||
    item.items.some((i) => i.name.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-3xl font-extrabold text-foreground mb-1">Billing & Orders</h1>
        <p className="text-muted text-sm">Review your order history, access purchase receipts, and manage licenses.</p>
      </div>

      {/* Search Bar */}
      <div className="relative max-w-md w-full">
        <Search className="w-4 h-4 text-muted absolute left-3 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search by order ID or product..."
          className="w-full pl-9 pr-4 py-2.5 rounded-xl border border-border bg-background focus:outline-none focus:border-primary text-sm transition-colors"
        />
      </div>

      {/* Orders Table */}
      <div className="bg-background border border-border rounded-2xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-light-bg border-b border-border text-xs font-black text-muted uppercase tracking-wider">
                <th className="p-4 sm:p-5">Order ID</th>
                <th className="p-4 sm:p-5">Date</th>
                <th className="p-4 sm:p-5">Purchased Items</th>
                <th className="p-4 sm:p-5">Total</th>
                <th className="p-4 sm:p-5">Status</th>
                <th className="p-4 sm:p-5 text-right">Invoice</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-sm">
              {filtered.map((order) => (
                <tr key={order.id} className="hover:bg-light-bg/30 transition-colors">
                  <td className="p-4 sm:p-5 font-bold text-foreground">{order.id}</td>
                  <td className="p-4 sm:p-5 text-muted font-medium">{order.date}</td>
                  <td className="p-4 sm:p-5">
                    <div className="space-y-1 max-w-[240px]">
                      {order.items.map((i, idx) => (
                        <p key={idx} className="font-bold text-foreground truncate">{i.name}</p>
                      ))}
                      <p className="text-[10px] text-muted font-medium">{order.licenseType}</p>
                    </div>
                  </td>
                  <td className="p-4 sm:p-5 font-extrabold text-foreground">${order.total.toFixed(2)}</td>
                  <td className="p-4 sm:p-5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-success/10 border border-success/20 text-success">
                      <span className="w-1.5 h-1.5 rounded-full bg-success"></span>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4 sm:p-5 text-right">
                    <button
                      onClick={() => setSelectedOrder(order)}
                      className="px-3.5 py-1.5 rounded-lg border border-border bg-background hover:bg-light-bg text-xs font-bold text-foreground transition-all inline-flex items-center gap-1.5"
                    >
                      <Eye className="w-3.5 h-3.5" /> View
                    </button>
                  </td>
                </tr>
              ))}

              {filtered.length === 0 && (
                <tr>
                  <td colSpan={6} className="p-12 text-center text-muted font-medium">
                    No order history matches your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* ─── Premium Invoice Details Modal Overlay ─── */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-background border border-border w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl relative animate-in fade-in zoom-in-95 duration-250">
            {/* Header */}
            <div className="p-5 border-b border-border flex items-center justify-between">
              <div>
                <span className="text-xs font-black text-primary uppercase tracking-widest">Order Invoice</span>
                <h3 className="text-lg font-extrabold text-foreground">{selectedOrder.id}</h3>
              </div>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="w-8 h-8 rounded-full border border-border flex items-center justify-center hover:bg-light-bg text-muted hover:text-foreground transition-all"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Content Body */}
            <div className="p-6 space-y-6">
              <div className="flex justify-between items-start text-sm">
                <div>
                  <span className="text-xs text-muted block">BILLED TO</span>
                  <p className="font-bold text-foreground">John Doe</p>
                  <p className="text-xs text-muted">john@example.com</p>
                </div>
                <div className="text-right">
                  <span className="text-xs text-muted block">INVOICE DATE</span>
                  <p className="font-bold text-foreground">{selectedOrder.date}</p>
                </div>
              </div>

              {/* Items Summary Table */}
              <div className="border border-border rounded-2xl overflow-hidden">
                <div className="p-4 bg-light-bg text-xs font-bold text-muted border-b border-border flex justify-between">
                  <span>Product Name</span>
                  <span>Amount</span>
                </div>
                <div className="divide-y divide-border">
                  {selectedOrder.items.map((i, idx) => (
                    <div key={idx} className="p-4 flex justify-between text-sm">
                      <div>
                        <p className="font-bold text-foreground">{i.name}</p>
                        <p className="text-[10px] text-muted">{selectedOrder.licenseType}</p>
                      </div>
                      <span className="font-extrabold text-foreground">${i.price.toFixed(2)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Calculations */}
              <div className="space-y-2 border-t border-border pt-4 text-sm">
                <div className="flex justify-between text-muted">
                  <span>Subtotal</span>
                  <span className="font-medium">${selectedOrder.total.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-muted">
                  <span>Platform Processing Fee (0%)</span>
                  <span className="font-medium">$0.00</span>
                </div>
                <div className="flex justify-between text-foreground font-extrabold text-base border-t border-dashed border-border pt-2">
                  <span>Total Amount Paid</span>
                  <span className="text-primary">${selectedOrder.total.toFixed(2)}</span>
                </div>
              </div>

              {/* Payout/Receipt details */}
              <div className="p-3 bg-light-bg rounded-xl text-xs text-muted flex items-start gap-2">
                <CheckCircle className="w-4 h-4 text-success shrink-0 mt-0.5" />
                <div>
                  <p className="font-bold text-foreground">Payment Confirmed</p>
                  <p className="mt-0.5">Settled via {selectedOrder.paymentMethod}. Thank you for purchasing from The99cart creators!</p>
                </div>
              </div>
            </div>

            {/* Actions Footer */}
            <div className="p-4 bg-light-bg border-t border-border flex justify-end gap-3">
              <button 
                onClick={() => {
                  window.print();
                }}
                className="h-10 px-4 border border-border bg-background rounded-xl font-bold text-xs text-foreground hover:bg-light-bg transition-all flex items-center gap-1.5"
              >
                <Printer className="w-3.5 h-3.5" /> Print Invoice
              </button>
              <button 
                onClick={() => setSelectedOrder(null)}
                className="h-10 px-5 bg-primary text-white rounded-xl font-bold text-xs hover:bg-primary/90 shadow-md shadow-primary/15 transition-all"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
