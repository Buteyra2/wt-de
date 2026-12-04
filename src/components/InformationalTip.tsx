import React, { useState } from 'react';
import { Sparkles, X, ChevronRight, BookOpen } from 'lucide-react';
import { informativeTips } from '../data/learningCornerData';

interface InformationalTipProps {
  topic?: string;
  className?: string;
  onOpenLearningCorner?: () => void;
}

export const InformationalTip: React.FC<InformationalTipProps> = ({
  topic,
  className = '',
  onOpenLearningCorner,
}) => {
  const [dismissed, setDismissed] = useState(false);

  if (dismissed) return null;

  // Find tip by topic or pick first
  const tip = topic
    ? informativeTips.find(t => t.topic.toLowerCase().includes(topic.toLowerCase())) || informativeTips[0]
    : informativeTips[0];

  return (
    <div
      className={`p-4 rounded-3xl bg-gradient-to-r from-cream-100 via-lavender-50 to-pink-50 border border-lavender-200/80 shadow-soft-sm relative transition-all ${className}`}
    >
      <button
        onClick={() => setDismissed(true)}
        className="absolute top-3 right-3 p-1 rounded-full text-ink-400 hover:text-ink-700 hover:bg-cream-200/60 transition-colors"
        title="Notu gizle"
      >
        <X className="w-3.5 h-3.5" />
      </button>

      <div className="flex items-start gap-3 pr-6">
        <div className="p-2 rounded-2xl bg-white text-lavender-800 shadow-soft-sm shrink-0 mt-0.5">
          <Sparkles className="w-4 h-4" />
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-semibold text-lavender-900 bg-lavender-200/60 px-2 py-0.5 rounded-full">
              Bilimsel İpucu • {tip.topic}
            </span>
          </div>
          <h4 className="text-xs font-semibold text-ink-900 mt-1">{tip.title}</h4>
          <p className="text-xs text-ink-700 mt-0.5 leading-relaxed">{tip.tip}</p>
          <div className="flex items-center justify-between mt-2 pt-1.5 border-t border-cream-200/60 text-[11px]">
            <span className="text-ink-400 italic text-[10px]">{tip.sourceNote}</span>
            {onOpenLearningCorner && (
              <button
                onClick={onOpenLearningCorner}
                className="text-lavender-800 hover:text-lavender-900 font-semibold inline-flex items-center gap-1 hover:underline text-[11px]"
              >
                <span>Öğrenme Köşesinde Oku</span>
                <ChevronRight className="w-3 h-3" />
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

