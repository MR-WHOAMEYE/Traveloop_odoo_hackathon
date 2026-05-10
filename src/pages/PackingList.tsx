import React, { useState } from "react";
import { ChevronLeft, CloudRain, X, ChevronDown, ChevronRight, GripVertical, Plus, StickyNote } from "lucide-react";
import { useNavigate, useParams } from "react-router-dom";
import { motion, AnimatePresence, Reorder } from "framer-motion";

interface Item {
  id: string;
  name: string;
  packed: boolean;
  qty?: number;
  note?: string;
}

interface Category {
  id: string;
  name: string;
  items: Item[];
}

const INITIAL_CATEGORIES: Category[] = [
  {
    id: "clothing",
    name: "Clothing",
    items: [
      { id: "c1", name: "T-shirts", packed: true, qty: 5 },
      { id: "c2", name: "Jeans", packed: false, qty: 2 },
      { id: "c3", name: "Light jacket", packed: false },
    ]
  },
  {
    id: "docs",
    name: "Documents",
    items: [
      { id: "d1", name: "Passport", packed: true, note: "Double check expiration" },
      { id: "d2", name: "Visa printout", packed: true },
    ]
  },
  {
    id: "electronics",
    name: "Electronics",
    items: [
      { id: "e1", name: "Phone charger", packed: true },
      { id: "e2", name: "Universal power adapter", packed: false },
      { id: "e3", name: "Power bank", packed: false, qty: 1 },
    ]
  }
];

export function PackingList() {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [dismissedAI, setDismissedAI] = useState(false);
  const [expandedCats, setExpandedCats] = useState<Record<string, boolean>>({
    "clothing": true,
    "docs": false,
    "electronics": true
  });

  const allItems = categories.flatMap(c => c.items);
  const packedCount = allItems.filter(i => i.packed).length;
  const totalItems = allItems.length;
  const packedPercent = totalItems === 0 ? 0 : Math.round((packedCount / totalItems) * 100);

  const toggleCategory = (catId: string) => {
    setExpandedCats(prev => ({ ...prev, [catId]: !prev[catId] }));
  };

  const toggleItem = (catId: string, itemId: string) => {
    setCategories(cats => cats.map(c => {
      if (c.id !== catId) return c;
      return {
        ...c,
        items: c.items.map(i => i.id === itemId ? { ...i, packed: !i.packed } : i)
      };
    }));
  };

  const handleReorder = (catId: string, newItems: Item[]) => {
    setCategories(cats => cats.map(c => {
      if (c.id !== catId) return c;
      return { ...c, items: newItems };
    }));
  };

  return (
    <div className="min-h-screen bg-bg-primary pb-24 sm:pb-8">
      {/* Header */}
      <header className="sticky top-0 z-50 h-14 bg-bg-primary/80 backdrop-blur-xl border-b border-border-subtle flex items-center px-4">
        <button onClick={() => navigate(-1)} className="p-1.5 -ml-1.5 rounded-full hover:bg-bg-tertiary text-text-muted hover:text-text-primary mr-2">
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h1 className="text-lg font-semibold text-text-primary">Packing List</h1>
      </header>

      <main className="max-w-3xl mx-auto p-4 sm:p-6 space-y-6">
        {/* ... (Progress and AI Banner omitted from edit, kept intact) */}
        {/* Progress Bar */}
        <div className="bg-bg-secondary rounded-xl p-5 border border-border-subtle shadow-sm">
          <div className="flex justify-between items-end mb-3">
            <span className="text-sm font-medium text-text-secondary">{packedCount} of {totalItems} items packed</span>
            <span className="text-sm font-mono font-bold text-text-primary">{packedPercent}%</span>
          </div>
          <div className="h-2 w-full bg-bg-tertiary rounded-full overflow-hidden">
            <motion.div 
              className="h-full bg-accent-primary rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${packedPercent}%` }}
              transition={{ duration: 0.5, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* AI Suggestion Banner */}
        <AnimatePresence>
          {!dismissedAI && (
            <motion.div 
              initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, height: 0, marginTop: 0 }}
              className="bg-accent-ai/10 border border-accent-ai/20 rounded-xl p-4 flex gap-3 relative overflow-hidden"
            >
              <div className="flex-shrink-0 mt-0.5">
                <CloudRain className="w-5 h-5 text-accent-ai" />
              </div>
              <div className="flex-1 pr-6">
                <p className="text-sm text-text-primary mb-3">
                  Rain expected in Tokyo Mar 15–18. Add umbrella and waterproof jacket?
                </p>
                <div className="flex gap-3">
                  <button className="px-4 py-1.5 bg-accent-ai text-black rounded-lg text-sm font-medium hover:bg-accent-ai/90 transition-colors">
                    Add All
                  </button>
                  <button onClick={() => setDismissedAI(true)} className="px-4 py-1.5 text-text-secondary hover:text-text-primary hover:bg-bg-tertiary rounded-lg text-sm font-medium transition-colors">
                    Dismiss
                  </button>
                </div>
              </div>
              <button onClick={() => setDismissedAI(true)} className="absolute top-2 right-2 p-1.5 text-text-muted hover:text-text-primary hover:bg-bg-tertiary rounded-md transition-colors">
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Categories */}
        <div className="space-y-4">
          {categories.map(cat => {
            const isExpanded = expandedCats[cat.id];
            const catPacked = cat.items.filter(i => i.packed).length;
            const catTotal = cat.items.length;
            const catPercent = catTotal === 0 ? 0 : (catPacked / catTotal) * 100;
            
            return (
              <div key={cat.id} className="bg-bg-secondary border border-border-subtle rounded-xl overflow-hidden">
                {/* Accordion Header */}
                <button 
                  onClick={() => toggleCategory(cat.id)}
                  className="w-full flex items-center px-4 py-4 bg-bg-secondary hover:bg-bg-tertiary/50 transition-colors"
                >
                  <div className="flex items-center gap-3 flex-1 text-left">
                    {isExpanded ? <ChevronDown className="w-5 h-5 text-text-muted" /> : <ChevronRight className="w-5 h-5 text-text-muted" />}
                    <span className="font-semibold text-text-primary">{cat.name}</span>
                    <span className="text-sm font-mono text-text-muted ml-2">{catPacked}/{catTotal}</span>
                  </div>
                  <div className="w-16 h-1 bg-bg-tertiary rounded-full overflow-hidden ml-4">
                    <div className="h-full bg-accent-primary" style={{ width: `${catPercent}%` }} />
                  </div>
                </button>

                {/* Accordion Body */}
                <AnimatePresence>
                  {isExpanded && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden"
                    >
                      <div className="px-2 pb-2">
                        <Reorder.Group axis="y" values={cat.items} onReorder={(newItems) => handleReorder(cat.id, newItems)} className="flex flex-col">
                          {cat.items.map(item => (
                            <Reorder.Item key={item.id} value={item} className="group flex items-center py-2.5 px-2 border-b border-border-subtle/50 last:border-0 relative bg-bg-secondary">
                              <div className="p-1 cursor-grab active:cursor-grabbing text-text-muted opacity-0 group-hover:opacity-100 transition-opacity">
                                <GripVertical className="w-4 h-4" />
                              </div>
                              
                              <button 
                                onClick={() => toggleItem(cat.id, item.id)}
                                className="ml-1 mr-3 flex-shrink-0 flex items-center justify-center w-5 h-5 rounded hover:bg-bg-tertiary transition-colors"
                              >
                                <div className={`w-[18px] h-[18px] rounded flex items-center justify-center border-2 transition-colors duration-150 ${item.packed ? 'bg-accent-primary border-accent-primary' : 'border-border-subtle bg-transparent'}`}>
                                  {item.packed && <svg className="w-3 h-3 text-white" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="M2.5 7.5L5.5 10.5L11.5 3.5" /></svg>}
                                </div>
                              </button>

                              <div className="flex-1 flex items-center gap-2 overflow-hidden">
                                <span className={`text-sm truncate transition-colors duration-150 ${item.packed ? 'text-text-muted line-through' : 'text-text-primary'}`}>
                                  {item.name}
                                </span>
                                {item.qty && item.qty > 1 && (
                                  <span className="flex-shrink-0 px-1.5 py-0.5 rounded text-[11px] font-mono bg-bg-tertiary text-text-secondary">x{item.qty}</span>
                                )}
                                {item.note && (
                                  <StickyNote className="flex-shrink-0 w-3.5 h-3.5 text-accent-ai" />
                                )}
                              </div>

                              <button className="p-1.5 text-text-muted hover:text-accent-danger hover:bg-accent-danger/10 rounded-md opacity-0 group-hover:opacity-100 transition-all">
                                <X className="w-4 h-4" />
                              </button>
                            </Reorder.Item>
                          ))}
                        </Reorder.Group>
                        
                        <button className="flex items-center gap-2 mt-2 py-2 px-8 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">
                          <Plus className="w-4 h-4" /> Add item
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </main>

      {/* Bulk Actions Bar (Desktop: Bottom Fixed, Mobile: FAB) */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-bg-secondary/90 backdrop-blur-md border-t border-border-subtle hidden sm:flex items-center justify-between z-40 max-w-7xl mx-auto">
        <button className="px-4 py-2 text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">Reset All</button>
        <div className="flex gap-3">
          <button className="px-4 py-2 border border-border-subtle hover:bg-bg-tertiary rounded-lg text-sm font-medium text-text-primary transition-colors">Mark All Packed</button>
          <button className="px-4 py-2 bg-text-primary text-bg-primary hover:bg-text-secondary rounded-lg text-sm font-medium transition-colors">Share Checklist</button>
        </div>
      </div>
      
      {/* Mobile FAB */}
      <button className="sm:hidden fixed bottom-6 right-6 w-14 h-14 bg-text-primary text-bg-primary rounded-full shadow-lg flex items-center justify-center z-40 hover:scale-105 active:scale-95 transition-transform">
        <Plus className="w-6 h-6" />
      </button>
    </div>
  );
}
