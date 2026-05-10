import React from "react";
import { ChevronLeft, Pencil, Trash, Sparkles, Plus, MoreVertical } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts";

const SPEND_DATA = [
  { name: "Transport", value: 850, color: "#3B82F6" },
  { name: "Stay", value: 1200, color: "#A78BFA" },
  { name: "Food", value: 650, color: "#F59E0B" },
  { name: "Activities", value: 400, color: "#10B981" },
  { name: "Shopping", value: 200, color: "#EC4899" },
  { name: "Misc", value: 100, color: "#6B7280" },
];

const DAILY_DATA = [
  { day: "Day 1", cost: 450 },
  { day: "Day 2", cost: 320 },
  { day: "Day 3", cost: 580 },
  { day: "Day 4", cost: 410 },
  { day: "Day 5", cost: 290 },
  { day: "Day 6", cost: 350 },
  { day: "Day 7", cost: 1000 },
];

const EXPENSES = [
  { id: 1, category: "Stay", name: "Ritz Carlton Tokyo", qty: 3, unitCost: 400, total: 1200 },
  { id: 2, category: "Transport", name: "JAL Flight SFO-NRT", qty: 1, unitCost: 850, total: 850 },
  { id: 3, category: "Food", name: "Sushi Dai", qty: 2, unitCost: 75, total: 150 },
  { id: 4, category: "Activities", name: "DisneySea Tickets", qty: 2, unitCost: 80, total: 160 },
];

export function Budget() {
  const navigate = useNavigate();
  const { id } = useParams();

  const totalSpent = 3400;
  const totalBudget = 4000;
  const percentSpent = Math.round((totalSpent / totalBudget) * 100);
  
  const getStatus = (percent: number) => {
    if (percent >= 100) return { label: "Over Budget", color: "text-accent-danger", bg: "bg-accent-danger/10" };
    if (percent >= 80) return { label: "Caution", color: "text-amber-400", bg: "bg-amber-500/10" };
    return { label: "On Track", color: "text-emerald-400", bg: "bg-emerald-500/10" };
  };
  const status = getStatus(percentSpent);

  return (
    <div className="min-h-screen bg-bg-primary pb-20">
      {/* Header */}
      <header className="sticky top-0 z-50 h-14 bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle flex items-center px-4">
        <button onClick={() => navigate(-1)} className="p-1.5 -ml-1.5 rounded-full hover:bg-bg-tertiary text-text-muted hover:text-text-primary mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-text-primary">Trip Budget</h1>
      </header>

      <main className="max-w-5xl mx-auto p-4 sm:p-6 space-y-6">
        {/* Budget Hero Card */}
        <div className="bg-bg-secondary rounded-2xl p-6 flex flex-col sm:flex-row items-center sm:justify-between gap-6">
          <div className="flex-1 text-center sm:text-left">
            <p className="text-xs text-text-muted uppercase tracking-wider mb-1">Total Budget</p>
            <div className="font-mono text-3xl sm:text-4xl font-bold text-text-primary mb-1">${totalSpent.toLocaleString()}</div>
            <p className="text-sm text-text-secondary">of ${totalBudget.toLocaleString()} estimated</p>
            <p className="text-sm text-text-muted mt-4">Avg $485/day</p>
          </div>
          
          <div className="flex flex-col items-center flex-shrink-0">
            <div className="relative flex items-center justify-center mb-4">
              <svg className="w-32 h-32 transform -rotate-90">
                <circle cx="64" cy="64" r="56" className="text-bg-tertiary" strokeWidth="8" stroke="currentColor" fill="transparent" />
                <circle cx="64" cy="64" r="56" className={status.color} strokeWidth="8" strokeDasharray={351.8} strokeDashoffset={351.8 - (percentSpent / 100) * 351.8} strokeLinecap="round" stroke="currentColor" fill="transparent" style={{ transition: "stroke-dashoffset 0.5s ease-in-out" }} />
              </svg>
              <span className="absolute font-mono text-xl font-bold text-text-primary">{percentSpent}%</span>
            </div>
            <div className={`px-3 py-1 rounded-full text-xs font-semibold ${status.bg} ${status.color}`}>
              {status.label}
            </div>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <div className="bg-bg-secondary rounded-xl p-4 sm:p-6">
            <h3 className="text-sm font-semibold text-text-secondary mb-4 uppercase tracking-wider">Spend by Category</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={SPEND_DATA} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                    {SPEND_DATA.map((entry, index) => (
                      <Cell key={index} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: 'var(--color-bg-secondary)', border: '1px solid var(--color-border-subtle)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--color-text-primary)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' }}
                    formatter={(value: number) => [`$${value}`, 'Spend']}
                  />
                  <Legend 
                    layout="vertical" verticalAlign="middle" align="right" 
                    iconType="circle"
                    formatter={(value, entry: any) => <span className="text-sm text-text-secondary ml-1">{value}</span>}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-bg-secondary rounded-xl p-4 sm:p-6">
            <h3 className="text-sm font-semibold text-text-secondary mb-4 uppercase tracking-wider">Spend by Day</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={DAILY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                  <XAxis dataKey="day" stroke="var(--color-text-muted)" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="var(--color-text-muted)" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                  <Tooltip 
                    cursor={{ fill: 'var(--color-bg-tertiary)' }}
                    contentStyle={{ backgroundColor: 'var(--color-bg-secondary)', border: '1px solid var(--color-border-subtle)', borderRadius: '8px' }}
                    itemStyle={{ color: 'var(--color-accent-primary)', fontFamily: 'ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace' }}
                    formatter={(value: number) => [`$${value}`, 'Cost']}
                  />
                  <Bar dataKey="cost" fill="var(--color-accent-primary)" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* AI Insights Card */}
        <div className="bg-accent-ai/10 border border-accent-ai/20 rounded-xl p-5">
          <div className="flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-accent-ai" />
            <h3 className="text-base font-semibold text-accent-ai">AI Insight</h3>
          </div>
          <ul className="space-y-3 mb-5">
            <li className="flex gap-3 text-sm text-text-primary">
              <span className="text-text-muted mt-0.5">•</span>
              <span>You're spending 35% on accommodation. Similar travelers spend 30%.</span>
            </li>
            <li className="flex gap-3 text-sm text-text-primary">
              <span className="text-text-muted mt-0.5">•</span>
              <span>Day 5 was your cheapest day. Great planning!</span>
            </li>
            <li className="flex gap-3 text-sm text-amber-400">
              <span className="text-amber-400/50 mt-0.5">⚠️</span>
              <span>At this rate, you'll exceed budget by $200 on Day 6.</span>
            </li>
          </ul>
          <div className="flex flex-wrap gap-2 text-xs">
            <button className="px-3 py-1.5 bg-bg-secondary hover:bg-bg-tertiary transition-colors rounded-full text-text-secondary">Find cheaper hotels?</button>
            <button className="px-3 py-1.5 bg-bg-secondary hover:bg-bg-tertiary transition-colors rounded-full text-text-secondary">Reduce food budget?</button>
          </div>
        </div>

        {/* Cost Breakdown Table */}
        <div className="bg-bg-secondary rounded-xl overflow-hidden border border-border-subtle">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-border-subtle text-xs uppercase tracking-wider text-text-muted bg-bg-tertiary/50">
                  <th className="py-3 px-4 font-semibold whitespace-nowrap">Category</th>
                  <th className="py-3 px-4 font-semibold">Item</th>
                  <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Qty</th>
                  <th className="py-3 px-4 font-semibold text-right whitespace-nowrap">Unit Cost</th>
                  <th className="py-3 px-4 font-semibold text-right">Total</th>
                  <th className="py-3 px-4 font-semibold text-center">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border-subtle/50">
                {EXPENSES.map(exp => {
                  const catColor = SPEND_DATA.find(s => s.name === exp.category)?.color;
                  return (
                    <tr key={exp.id} className="hover:bg-bg-tertiary/30 transition-colors">
                      <td className="py-3 px-4">
                        <div className="flex items-center gap-2">
                          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: catColor }}></span>
                          <span className="text-sm font-medium text-text-secondary">{exp.category}</span>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-sm text-text-primary">{exp.name}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary font-mono text-right">{exp.qty}</td>
                      <td className="py-3 px-4 text-sm text-text-secondary font-mono text-right">${exp.unitCost.toLocaleString()}</td>
                      <td className="py-3 px-4 text-sm text-text-primary font-mono font-medium text-right">${exp.total.toLocaleString()}</td>
                      <td className="py-3 px-4">
                        <div className="flex items-center justify-center gap-2">
                          <button className="p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-md transition-colors"><Pencil className="w-4 h-4" /></button>
                          <button className="p-1.5 text-text-muted hover:text-accent-danger hover:bg-accent-danger/10 rounded-md transition-colors"><Trash className="w-4 h-4" /></button>
                        </div>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
              <tfoot className="border-t-2 border-border-subtle bg-bg-tertiary/20">
                <tr>
                  <td colSpan={2}>
                    <button className="flex items-center gap-2 py-3 px-4 text-sm font-medium text-accent-primary hover:text-accent-primary/80 transition-colors">
                      <Plus className="w-4 h-4" /> Add Expense
                    </button>
                  </td>
                  <td colSpan={2} className="py-3 px-4 text-right text-sm text-text-secondary uppercase tracking-wider">Grand Total</td>
                  <td className="py-3 px-4 text-right font-mono font-bold text-lg text-text-primary">${totalSpent.toLocaleString()}</td>
                  <td></td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
