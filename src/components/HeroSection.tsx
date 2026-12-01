import { AlertCircle, CheckCircle2, MapPin } from 'lucide-react';

const CORE_TOPICS = [
  '基礎握拍與發球',
  '正反手底線抽球',
  '廚房區 NVZ 丁克球',
  '雙打站位與基本戰術',
];

export function HeroSection() {
  return (
    <section className="bg-brand-navy text-white pt-8 pb-12 px-4 sm:px-6 lg:px-8 border-b-4 border-brand-orange relative overflow-hidden">
      {/* Subtle pickleball court line geometry */}
      <div className="absolute inset-0 opacity-10 pointer-events-none" aria-hidden="true">
        <div className="max-w-6xl mx-auto h-full border-x-2 border-white relative">
          <div className="absolute top-1/2 left-0 right-0 border-t-2 border-dashed border-white" />
        </div>
      </div>

      <div className="max-w-6xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
        {/* Left Brand Proposition */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center gap-1.5 sm:gap-2 text-brand-orange text-xs sm:text-sm font-bold tracking-normal sm:tracking-wide whitespace-nowrap">
            <MapPin className="w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0" />
            <span>台中・台南・高雄・屏東 巡迴授課</span>
            <span className="hidden sm:inline text-slate-500" aria-hidden="true">·</span>
            <span className="hidden sm:inline text-slate-300 font-medium">Orange Pickleball</span>
          </div>

          <h1 className="text-[20px] min-[360px]:text-[22px] sm:text-4xl font-black tracking-tight leading-snug sm:leading-tight">
            從零開始愛上匹克球，
            <br />
            <span className="text-brand-orange">柳橙教練</span> 帶你穩健邁向 3.0！
          </h1>

          <p className="text-slate-300 text-sm sm:text-base leading-relaxed max-w-2xl">
            專為新手與初階球友設計的系統化課程。無論是 1 對 1 動作精修，還是揪團 8 人歡樂開打，皆可依人數彈性計費，輕鬆無負擔體驗全球最火紅的拍類運動！
          </p>

          <div className="flex flex-wrap gap-2.5 pt-1">
            <div className="text-xs bg-slate-800/90 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>免費提供體驗球拍</span>
            </div>
            <div className="text-xs bg-slate-800/90 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
              <span>1～8 人彈性揪團計價</span>
            </div>
            <div className="text-xs bg-slate-800/90 text-slate-200 px-3 py-1.5 rounded-lg border border-slate-700 flex items-center gap-1.5">
              <AlertCircle className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span>教練費不含場地租借費</span>
            </div>
          </div>
        </div>

        {/* Right Coach Card */}
        <div className="lg:col-span-5">
          <div className="bg-brand-navy-light/95 backdrop-blur-md rounded-2xl p-5 sm:p-6 border border-slate-700 shadow-xl">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-brand-orange to-amber-500 flex flex-col items-center justify-center text-white shadow-lg shrink-0">
                <span className="text-2xl leading-none" role="img" aria-label="柳橙">
                  🍊
                </span>
                <span className="text-[10px] font-black tracking-wider uppercase mt-1">
                  COACH
                </span>
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-lg font-extrabold text-white">柳橙教練</h2>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    駐點指導
                  </span>
                </div>
                <p className="text-xs text-brand-orange font-semibold mt-0.5">
                  教學程度：零基礎新手 ～ DUPR 3.0
                </p>
                <p className="text-xs text-slate-400 mt-1 tabular-nums">
                  單堂時長：1 小時 / 堂
                </p>
              </div>
            </div>

            <div className="mt-4 pt-4 border-t border-slate-700/80 space-y-2.5">
              <p className="text-xs font-bold text-slate-300">核心教學項目</p>
              <div className="grid grid-cols-2 gap-2 text-xs text-slate-200">
                {CORE_TOPICS.map((topic) => (
                  <div
                    key={topic}
                    className="flex items-center gap-2 bg-slate-800/80 px-2.5 py-2 rounded-lg border border-slate-700/50"
                  >
                    <CheckCircle2 className="w-3.5 h-3.5 text-brand-orange shrink-0" />
                    <span className="truncate">{topic}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
