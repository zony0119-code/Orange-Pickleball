import { CalendarPlus, ClipboardList, Table2 } from 'lucide-react';

interface HeaderProps {
  activeTab: 'booking' | 'records';
  recordCount: number;
  onSwitchTab: (tab: 'booking' | 'records') => void;
  onOpenPriceTable: () => void;
}

export function Header({
  activeTab,
  recordCount,
  onSwitchTab,
  onOpenPriceTable,
}: HeaderProps) {
  return (
    <header className="bg-brand-navy text-white sticky top-0 z-40 border-b border-slate-800 shadow-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Row: Brand + Desktop Nav + Action */}
        <div className="h-14 sm:h-16 flex items-center justify-between gap-3 sm:gap-4 md:gap-8">
          {/* Zone 1: Brand Wordmark */}
          <button
            type="button"
            onClick={() => onSwitchTab('booking')}
            className="flex items-center gap-2.5 sm:gap-3 text-left whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange rounded-lg pr-1"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-brand-orange flex items-center justify-center shadow-md shadow-brand-orange/25 shrink-0">
              <svg
                className="w-4 h-4 sm:w-5 sm:h-5 text-white"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="9" />
                <circle cx="9.5" cy="9.5" r="1" fill="currentColor" />
                <circle cx="14.5" cy="9.5" r="1" fill="currentColor" />
                <circle cx="12" cy="12" r="1" fill="currentColor" />
                <circle cx="9.5" cy="14.5" r="1" fill="currentColor" />
                <circle cx="14.5" cy="14.5" r="1" fill="currentColor" />
              </svg>
            </div>
            <span className="font-extrabold text-base sm:text-lg tracking-tight text-white">
              柳橙匹克
            </span>
          </button>

          {/* Zone 2: Desktop / Tablet Navigation Switcher */}
          <nav
            aria-label="主導覽列"
            className="hidden sm:flex items-center gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/70"
          >
            <button
              type="button"
              onClick={() => onSwitchTab('booking')}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                activeTab === 'booking'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <CalendarPlus className="w-4 h-4 shrink-0" />
              <span>課程預約</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('records')}
              className={`px-4 py-1.5 rounded-lg text-sm font-bold transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                activeTab === 'records'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <ClipboardList className="w-4 h-4 shrink-0" />
              <span>我的預約紀錄</span>
              <span
                className={`ml-0.5 text-[11px] font-extrabold tabular-nums px-1.5 py-0.5 rounded-full ${
                  activeTab === 'records'
                    ? 'bg-white text-brand-orange'
                    : 'bg-brand-orange text-white'
                }`}
              >
                {recordCount}
              </span>
            </button>
          </nav>

          {/* Zone 3: Price Table Action */}
          <div className="flex items-center shrink-0">
            <button
              type="button"
              onClick={onOpenPriceTable}
              className="px-3 sm:px-3.5 py-1.5 rounded-lg text-xs font-bold text-slate-200 hover:text-white bg-slate-800 hover:bg-slate-700 border border-slate-700 transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange"
            >
              <Table2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>收費價目表</span>
            </button>
          </div>
        </div>

        {/* Mobile Bottom Row: Spacious Full-Width Navigation Switcher */}
        <nav
          aria-label="行動版導覽列"
          className="sm:hidden pb-2.5"
        >
          <div className="grid grid-cols-2 gap-1.5 bg-slate-800/80 p-1 rounded-xl border border-slate-700/70">
            <button
              type="button"
              onClick={() => onSwitchTab('booking')}
              className={`py-2 px-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                activeTab === 'booking'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <CalendarPlus className="w-3.5 h-3.5 shrink-0" />
              <span>課程預約</span>
            </button>
            <button
              type="button"
              onClick={() => onSwitchTab('records')}
              className={`py-2 px-2 rounded-lg text-xs font-bold transition-colors whitespace-nowrap flex items-center justify-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                activeTab === 'records'
                  ? 'bg-brand-orange text-white shadow-sm'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              <ClipboardList className="w-3.5 h-3.5 shrink-0" />
              <span>我的預約紀錄</span>
              <span
                className={`text-[11px] font-extrabold tabular-nums px-1.5 py-0.5 rounded-full leading-none ${
                  activeTab === 'records'
                    ? 'bg-white text-brand-orange'
                    : 'bg-brand-orange text-white'
                }`}
              >
                {recordCount}
              </span>
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
