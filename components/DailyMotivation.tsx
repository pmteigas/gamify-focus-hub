
import React from 'react';
import { DailyContent } from '../types';
import { QuoteIcon, LinkIcon } from '../constants';

interface DailyMotivationProps {
  content: DailyContent | null;
}

const DailyMotivation: React.FC<DailyMotivationProps> = ({ content }) => {
  if (!content) {
    return (
      <div className="flex justify-center items-center h-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-teal-400"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-4">
        <QuoteIcon />
        <div>
          <h3 className="font-semibold text-gray-400 text-sm mb-1">Frase do Dia</h3>
          <p className="text-gray-300 italic">"{content.quote}"</p>
        </div>
      </div>
      <div className="flex items-start gap-4">
        <LinkIcon />
        <div>
          <h3 className="font-semibold text-gray-400 text-sm mb-1">Artigo / Podcast</h3>
          <a
            href={content.link.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-teal-400 hover:text-teal-300 hover:underline transition-colors"
          >
            {content.link.title}
          </a>
        </div>
      </div>
    </div>
  );
};

export default DailyMotivation;
