import { useLanguage } from '../context/language';

export const SearchFilter = ({ searchQuery, setSearchQuery, inputRef }) => {
  const { t } = useLanguage();

  return (
    <div className="relative max-w-md w-full">
      <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
        <span className="material-symbols-outlined text-lg">search</span>
      </div>
      <input
        ref={inputRef}
        type="text"
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        placeholder={t('searchPlaceholder')}
        className="w-full pl-10 pr-16 py-2 bg-slate-900/70 border border-slate-800 rounded-xl text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 transition-colors"
      />
      {searchQuery ? (
        <button
          onClick={() => setSearchQuery('')}
          className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-200 cursor-pointer"
          aria-label="Clear search"
        >
          <span className="material-symbols-outlined text-sm">close</span>
        </button>
      ) : (
        <kbd className="hidden sm:inline-flex items-center absolute inset-y-0 right-2.5 my-auto h-5 px-1.5 rounded bg-slate-800/80 border border-slate-700 text-[10px] font-mono text-slate-400 pointer-events-none">
          Ctrl+K
        </kbd>
      )}
    </div>
  );
};

export default SearchFilter;
