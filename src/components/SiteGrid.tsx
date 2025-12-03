
import React from 'react';
import { SiteInfo } from '../types';
import { ExternalLink } from 'lucide-react';

interface SiteGridProps {
  sites: SiteInfo[];
}

const SiteGrid: React.FC<SiteGridProps> = ({ sites }) => {
  return (
    <div className="mt-12 mb-12">
      <div className="flex items-center mb-6">
        <h3 className="text-lg font-bold text-slate-800">支持平台</h3>
        <div className="ml-4 h-[1px] flex-1 bg-gray-200"></div>
      </div>
      
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {sites.map((site) => (
          <a
            key={site.name}
            href={site.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center p-4 bg-white rounded-xl border border-gray-100 shadow-sm hover:shadow-md hover:border-indigo-100 transition-all duration-300"
          >
            <span className={`text-2xl font-black mb-2 ${site.iconColor} group-hover:scale-110 transition-transform`}>
              {site.name.substring(0, 1)}
            </span>
            <div className="flex items-center gap-1">
              <span className="text-sm font-medium text-slate-600 group-hover:text-slate-900">
                {site.name}
              </span>
              <ExternalLink size={10} className="text-gray-300 group-hover:text-indigo-400 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default SiteGrid;
