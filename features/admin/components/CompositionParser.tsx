'use client';

import { parseComposition } from '@/features/admin/lib/ingredient-parser';
import { motion, AnimatePresence } from 'framer-motion';

interface CompositionParserProps {
  composition: string;
}

export function CompositionParser({ composition }: CompositionParserProps) {
  const ingredients = parseComposition(composition);

  if (ingredients.length === 0) return null;

  return (
    <div className="mt-2 p-3 bg-[#1A8D42]/5 rounded-xl border border-[#1A8D42]/20">
      <p className="text-[11px] font-bold text-[#1A8D42] uppercase tracking-wider mb-2">
        Parsed Ingredients Preview
      </p>
      <div className="space-y-1.5">
        <AnimatePresence>
          {ingredients.map((ing, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-2"
            >
              <span className="material-symbols-outlined text-[#1A8D42] text-[14px]">biotech</span>
              <span className="text-[12px] font-semibold text-[#111814]">{ing.name}</span>
              {ing.dosage && (
                <span className="text-[11px] font-bold text-[#1A8D42] bg-[#1A8D42]/10 px-1.5 py-0.5 rounded">
                  {ing.dosage}
                </span>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
