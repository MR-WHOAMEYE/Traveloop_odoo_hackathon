import React, { useState } from "react";
import { ChevronLeft, Download, Printer, Mail, Camera, SwitchCamera, Loader2, CheckCircle2 } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

const SPEND_DATA = [
  { name: "Transport", value: 850, color: "#3B82F6" },
  { name: "Stay", value: 1200, color: "#A78BFA" },
  { name: "Food", value: 50, color: "#F59E0B" },
];

const EXPENSES = [
  { id: 1, category: "Stay", color: "#A78BFA", desc: "Ritz Carlton Tokyo", qty: "3 nights", unit: "$400", total: 1200 },
  { id: 2, category: "Transport", color: "#3B82F6", desc: "JAL Flight SFO-NRT", qty: "1 roundtrip", unit: "$850", total: 850 },
  { id: 3, category: "Food", color: "#F59E0B", desc: "Sushi Dai", qty: "2 adults", unit: "$25", total: 50 },
];

export function Invoice() {
  const navigate = useNavigate();
  const { id } = useParams();
  const [isPaid, setIsPaid] = useState(false);
  const [scanningId, setScanningId] = useState<number | null>(null);
  const [scannedReceipts, setScannedReceipts] = useState<Record<number, boolean>>({});

  const handleScanReceipt = (expenseId: number) => {
    setScanningId(expenseId);
    setTimeout(() => {
      setScanningId(null);
      setScannedReceipts(prev => ({ ...prev, [expenseId]: true }));
    }, 2000);
  };

  const subtotal = 2100;
  const tax = 210; // 10%
  const grandTotal = subtotal + tax;

  return (
    <div className="min-h-screen bg-bg-primary pb-24 sm:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 h-14 bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle flex items-center justify-between px-4">
        <div className="flex items-center">
          <button onClick={() => navigate(-1)} className="p-1.5 -ml-1.5 rounded-full hover:bg-bg-tertiary text-text-muted hover:text-text-primary mr-2">
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="font-mono text-xs text-text-muted hidden sm:block">#TRV-2026-001</span>
        </div>
        <div className="flex bg-bg-tertiary/50 p-1 rounded-lg">
          <button className="p-2 text-text-muted hover:text-text-primary transition-colors rounded-md hover:bg-bg-tertiary"><Download className="w-4 h-4" /></button>
          <button className="p-2 text-text-muted hover:text-text-primary transition-colors rounded-md hover:bg-bg-tertiary"><Printer className="w-4 h-4" /></button>
          <button className="p-2 text-text-muted hover:text-text-primary transition-colors rounded-md hover:bg-bg-tertiary"><Mail className="w-4 h-4" /></button>
        </div>
      </header>

      <main className="max-w-6xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Invoice Meta */}
        <div className="bg-bg-secondary rounded-xl p-5 border border-border-subtle flex justify-between items-start">
          <div>
            <span className="font-mono text-xs text-text-muted sm:hidden block mb-2">#TRV-2026-001</span>
            <h1 className="text-xl font-bold text-text-primary mb-1">Tokyo Full Experience</h1>
            <p className="text-sm text-text-secondary">Generated on May 10, 2026</p>
          </div>
          <div className={`px-3 py-1 rounded-full text-xs font-semibold ${isPaid ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'}`}>
            {isPaid ? 'Paid' : 'Pending'}
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-6">
          {/* Expense Table (60%) */}
          <div className="flex-1 space-y-4">
            <div className="bg-bg-secondary rounded-xl overflow-x-auto border border-border-subtle">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-border-subtle text-xs uppercase tracking-wider text-text-muted bg-bg-tertiary/50">
                    <th className="py-3 px-4 font-semibold">#</th>
                    <th className="py-3 px-4 font-semibold">Category</th>
                    <th className="py-3 px-4 font-semibold">Description</th>
                    <th className="py-3 px-4 font-semibold whitespace-nowrap">Qty/Details</th>
                    <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Unit Cost</th>
                    <th className="py-3 px-4 font-semibold text-right">Amount</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-subtle/50">
                  {EXPENSES.map((exp, idx) => (
                    <tr key={exp.id} className="hover:bg-bg-tertiary/30 transition-colors">
                      <td className="py-3 px-4 text-sm text-text-muted">{idx + 1}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: exp.color }}></span>
                          <span className="text-sm text-text-secondary">{exp.category}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4">
                        <div className="text-sm font-medium text-text-primary">{exp.desc}</div>
                        {scannedReceipts[exp.id] ? (
                          <div className="flex items-center gap-1 mt-1 text-[11px] text-emerald-400 font-medium">
                            <CheckCircle2 className="w-3 h-3" /> Receipt Verified
                          </div>
                        ) : (
                          <button 
                            onClick={() => handleScanReceipt(exp.id)}
                            disabled={scanningId === exp.id}
                            className={`flex items-center gap-1 mt-1 text-[11px] hover:text-accent-ai/80 transition-colors font-medium ${scanningId === exp.id ? 'text-accent-ai/50 cursor-not-allowed' : 'text-accent-ai'}`}
                          >
                            {scanningId === exp.id ? (
                              <><Loader2 className="w-3 h-3 animate-spin" /> Scanning with AI...</>
                            ) : (
                              <><Camera className="w-3 h-3" /> Upload Receipt</>
                            )}
                          </button>
                        )}
                      </td>
                      <td className="py-3 px-4 text-sm text-text-secondary">{exp.qty}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary font-mono text-right">{exp.unit}</td>
                      <td className="py-3 px-4 text-sm text-text-primary font-mono font-medium text-right">${exp.total.toLocaleString()}</td>
                    </tr>
                  ))}
                  
                  {/* Totals Section */}
                  <tr className="border-t-2 border-border-subtle">
                    <td colSpan={4} rowSpan={4} className="p-4 bg-bg-tertiary/20 align-top">
                      <div className="text-sm text-text-secondary mb-2">Payment Notes:</div>
                      <p className="text-xs text-text-muted max-w-sm">Please submit all receipts before processing. Reimbursements take 3-5 business days upon approval.</p>
                    </td>
                    <td className="py-3 px-4 text-right text-sm text-text-secondary">Subtotal</td>
                    <td className="py-3 px-4 text-right font-mono text-sm text-text-primary">${subtotal.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 text-right text-sm text-text-secondary">Tax (10%)</td>
                    <td className="py-2 px-4 text-right font-mono text-sm text-text-primary">${tax.toLocaleString()}</td>
                  </tr>
                  <tr>
                    <td className="py-2 px-4 text-right text-sm text-text-secondary">Discount</td>
                    <td className="py-2 px-4 text-right font-mono text-sm text-text-primary">$0</td>
                  </tr>
                  <tr className="border-t border-border-subtle bg-bg-tertiary/30">
                    <td className="py-3 px-4 text-right text-sm font-medium text-text-primary uppercase tracking-wider">Grand Total</td>
                    <td className="py-3 px-4 text-right font-mono font-bold text-lg text-text-primary">${grandTotal.toLocaleString()}</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Budget Insights (40%) */}
          <div className="lg:w-80 shrink-0 space-y-4">
            <div className="bg-bg-secondary rounded-xl p-6 border border-border-subtle">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wider mb-4">Budget Insights</h3>
              
              <div className="h-40 mb-6">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={SPEND_DATA} cx="50%" cy="50%" innerRadius={40} outerRadius={60} paddingAngle={2} dataKey="value">
                      {SPEND_DATA.map((entry, index) => (
                        <Cell key={index} fill={entry.color} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-end border-b border-border-subtle pb-2">
                  <span className="text-sm text-text-secondary">Total Spent</span>
                  <span className="font-mono text-xl font-bold text-text-primary">${grandTotal.toLocaleString()}</span>
                </div>
                <div className="flex justify-between items-end border-b border-border-subtle pb-2">
                  <span className="text-sm text-text-secondary">Budget</span>
                  <span className="font-mono text-base text-text-primary">$2,500</span>
                </div>
                <div className="flex justify-between items-end">
                  <span className="text-sm text-text-secondary">Remaining</span>
                  <span className="font-mono text-base text-emerald-400">$190</span>
                </div>
              </div>

              <div className="pt-4 border-t border-border-subtle flex items-center justify-between">
                <span className="text-sm font-medium text-text-primary">Mark as Paid</span>
                <button 
                  onClick={() => setIsPaid(!isPaid)}
                  className={`w-12 h-6 rounded-full transition-colors relative ${isPaid ? 'bg-emerald-500' : 'bg-bg-tertiary'}`}
                >
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all shadow-sm ${isPaid ? 'left-6' : 'left-0.5'}`} />
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Action Bar Mobile Sticky */}
      <div className="sm:hidden fixed bottom-0 left-0 right-0 p-4 bg-bg-secondary/90 backdrop-blur-md border-t border-border-subtle z-40 flex gap-2">
        <button className="flex-1 py-3 bg-text-primary text-bg-primary rounded-xl font-semibold flex items-center justify-center gap-2">
          <Download className="w-4 h-4" /> PDF
        </button>
        <button className="p-3 bg-bg-tertiary text-text-primary rounded-xl flex items-center justify-center">
          <Mail className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
