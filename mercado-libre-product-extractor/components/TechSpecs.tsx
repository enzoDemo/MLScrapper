
import React from 'react';
import { TechSpecGroup } from '../types';

interface TechSpecsProps {
  specs: TechSpecGroup[];
}

const TechSpecs: React.FC<TechSpecsProps> = ({ specs }) => {
  return (
    <div>
      <h3 className="text-lg font-semibold text-slate-700 border-b pb-2 mb-4">Ficha técnica</h3>
      <div className="space-y-4">
        {specs.map((group) => (
          <div key={group.title}>
            <h4 className="font-semibold text-slate-600 mb-2 text-md">{group.title}</h4>
            <ul className="divide-y divide-slate-100">
              {group.attributes.map((attr, index) => (
                <li key={index} className="flex justify-between items-center py-2 px-2 rounded-md even:bg-slate-50 text-sm">
                  <span className="font-medium text-slate-500">{attr.id}</span>
                  <span className="text-slate-800 text-right">{attr.text}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
};

export default TechSpecs;
