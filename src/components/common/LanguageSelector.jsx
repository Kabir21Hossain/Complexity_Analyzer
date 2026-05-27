import clsx from 'clsx';
import { FiChevronDown, FiCode } from 'react-icons/fi';
import { LANGUAGES } from '../../data/languages';

export default function LanguageSelector({ value, onChange }) {
  return (
    <div className="relative flex items-center">
      <FiCode className="pointer-events-none absolute left-2.5 h-3 w-3 text-slate-500 z-10" />
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className={clsx(
          'h-8 min-w-[108px] appearance-none rounded-md border border-white/10',
          'bg-[#12121a] pl-8 pr-7 text-xs font-medium text-slate-300 cursor-pointer',
          'hover:border-cyan-500/25 focus:outline-none focus:ring-1 focus:ring-cyan-500/30 focus:border-cyan-500/30'
        )}
      >
        {LANGUAGES.map((lang) => (
          <option key={lang.id} value={lang.id} className="bg-slate-900">
            {lang.label}
          </option>
        ))}
      </select>
      <FiChevronDown className="pointer-events-none absolute right-2 top-1/2 h-3 w-3 -translate-y-1/2 text-slate-500" />
    </div>
  );
}
