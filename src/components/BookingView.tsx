import {
  AlertTriangle,
  CheckCircle,
  CheckCircle2,
  Info,
  MapPin,
  Receipt,
  Table2,
} from 'lucide-react';
import {
  BookingRecord,
  LOCATIONS,
  LocationId,
  PRICING_TIERS,
  SKILL_LEVELS,
  TIME_SLOTS,
} from '../types/booking';

interface BookingViewProps {
  location: LocationId;
  date: string;
  minDate: string;
  timeSlot: string;
  headcount: number;
  skillLevel: string;
  studentName: string;
  studentContact: string;
  needPaddle: boolean;
  note: string;
  bookings: BookingRecord[];
  onSelectLocation: (loc: LocationId) => void;
  onChangeDate: (date: string) => void;
  onSelectTimeSlot: (slot: string) => void;
  onSelectHeadcount: (count: number) => void;
  onChangeSkillLevel: (level: string) => void;
  onChangeStudentName: (name: string) => void;
  onChangeStudentContact: (contact: string) => void;
  onChangeNeedPaddle: (need: boolean) => void;
  onChangeNote: (note: string) => void;
  onOpenPriceTable: () => void;
  onSubmit: () => void;
}

export function BookingView({
  location,
  date,
  minDate,
  timeSlot,
  headcount,
  skillLevel,
  studentName,
  studentContact,
  needPaddle,
  note,
  bookings,
  onSelectLocation,
  onChangeDate,
  onSelectTimeSlot,
  onSelectHeadcount,
  onChangeSkillLevel,
  onChangeStudentName,
  onChangeStudentContact,
  onChangeNeedPaddle,
  onChangeNote,
  onOpenPriceTable,
  onSubmit,
}: BookingViewProps) {
  const currentLocation = LOCATIONS.find((l) => l.id === location);
  const currentTier = PRICING_TIERS[headcount];
  const totalPrice = currentTier.unitPrice * headcount;
  const currentSkillShort =
    SKILL_LEVELS.find((s) => s.value === skillLevel)?.shortLabel ?? '零基礎新手';

  const userBookedSlots = bookings
    .filter((b) => b.location === location && b.date === date)
    .map((b) => b.timeSlot);

  return (
    <main className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left 3-Step Form */}
        <div className="lg:col-span-7 space-y-6">
          {/* Step 1: Location & Date/Time */}
          <section className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-7 h-7 rounded-lg bg-brand-orange text-white font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums">
                1
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-brand-navy">
                  選擇教學據點與上課時段
                </h2>
                <p className="text-xs text-slate-500">
                  請先挑選縣市據點，再選擇日期與可預約時段
                </p>
              </div>
            </div>

            {/* Locations */}
            <div className="mb-5">
              <label className="block text-sm font-bold text-slate-700 mb-2">
                教學縣市據點 <span className="text-brand-orange">*</span>
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {LOCATIONS.map((loc) => {
                  const isSelected = location === loc.id;
                  return (
                    <button
                      key={loc.id}
                      type="button"
                      onClick={() => onSelectLocation(loc.id)}
                      className={`py-2.5 px-3 rounded-xl font-extrabold text-sm border transition-all flex items-center justify-center gap-1.5 min-h-[42px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                        isSelected
                          ? 'bg-brand-navy text-white border-brand-navy shadow-md'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-brand-orange hover:text-brand-orange'
                      }`}
                    >
                      <MapPin
                        className={`w-4 h-4 shrink-0 ${
                          isSelected ? 'text-brand-orange' : 'text-slate-400'
                        }`}
                      />
                      <span>{loc.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="mt-2.5 p-3 rounded-xl bg-slate-50 border border-slate-200/70 flex items-start gap-2 text-xs text-slate-600">
                <Info className="w-4 h-4 text-brand-orange shrink-0 mt-0.5" />
                <span>{currentLocation?.venueHint ?? ''}</span>
              </div>
            </div>

            {/* Date & Time Slots */}
            <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
              <div className="sm:col-span-5">
                <label
                  htmlFor="bookingDate"
                  className="block text-sm font-bold text-slate-700 mb-2"
                >
                  預約日期 <span className="text-brand-orange">*</span>
                </label>
                <input
                  type="date"
                  id="bookingDate"
                  value={date}
                  min={minDate}
                  onChange={(e) => onChangeDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm font-medium text-slate-800 tabular-nums focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange"
                />
              </div>

              <div className="sm:col-span-7">
                <div className="flex items-center justify-between mb-2">
                  <span className="block text-sm font-bold text-slate-700">
                    選擇時段 (1小時/堂) <span className="text-brand-orange">*</span>
                  </span>
                  <span className="text-[11px] text-slate-400">灰色為已額滿</span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {TIME_SLOTS.map((slot) => {
                    const isBooked =
                      slot.defaultBooked || userBookedSlots.includes(slot.time);
                    const isSelected = !isBooked && timeSlot === slot.time;

                    if (isBooked) {
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled
                          className="py-2 px-2 rounded-xl border border-slate-200 bg-slate-100 text-slate-400 text-xs font-medium cursor-not-allowed flex flex-col items-center justify-center min-h-[48px] tabular-nums"
                        >
                          <span className="line-through">{slot.time}</span>
                          <span className="text-[10px] text-slate-400">已額滿</span>
                        </button>
                      );
                    }

                    return (
                      <button
                        key={slot.time}
                        type="button"
                        onClick={() => onSelectTimeSlot(slot.time)}
                        className={`py-2 px-2 rounded-xl border text-xs font-bold transition-all flex flex-col items-center justify-center min-h-[48px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                          isSelected
                            ? 'bg-brand-orange text-white border-brand-orange shadow-sm'
                            : 'bg-white text-slate-700 border-slate-200 hover:border-brand-orange hover:text-brand-orange'
                        }`}
                      >
                        <span>{slot.time}</span>
                        <span
                          className={`text-[10px] ${
                            isSelected ? 'text-orange-100' : 'text-emerald-600'
                          }`}
                        >
                          可預約
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* Step 2: Headcount & Skill Level */}
          <section className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-5">
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-lg bg-brand-orange text-white font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums">
                  2
                </span>
                <div>
                  <h2 className="text-lg font-extrabold text-brand-navy">
                    選擇上課人數與程度
                  </h2>
                  <p className="text-xs text-slate-500">
                    人數越多每人單價越優惠（最多 8 人滿編班）
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={onOpenPriceTable}
                className="text-xs font-bold text-brand-orange hover:text-brand-orange-hover bg-brand-orange-light px-3 py-1.5 rounded-lg border border-brand-orange/20 flex items-center gap-1.5 self-start sm:self-auto transition-colors whitespace-nowrap shrink-0"
              >
                <Table2 className="w-3.5 h-3.5" />
                <span>查看完整價目表</span>
              </button>
            </div>

            {/* 1-8 Headcount Selector */}
            <div className="mb-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-sm font-bold text-slate-700">
                  預計上課人數 (1～8 人)
                </span>
                <span className="text-xs font-extrabold text-brand-orange bg-brand-orange-light px-2.5 py-0.5 rounded-full">
                  {currentTier.label}
                </span>
              </div>

              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {Object.entries(PRICING_TIERS).map(([numStr, tier]) => {
                  const num = Number(numStr);
                  const isSelected = headcount === num;
                  return (
                    <button
                      key={num}
                      type="button"
                      onClick={() => onSelectHeadcount(num)}
                      className={`py-2.5 px-1 rounded-xl border transition-all flex flex-col items-center justify-center min-h-[52px] tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-orange ${
                        isSelected
                          ? 'bg-brand-orange text-white border-brand-orange shadow-md scale-[1.02]'
                          : 'bg-white text-slate-700 border-slate-200 hover:border-brand-orange'
                      }`}
                    >
                      <span className="text-sm font-black">{num}人</span>
                      <span
                        className={`text-[11px] font-bold mt-0.5 ${
                          isSelected ? 'text-orange-100' : 'text-brand-orange'
                        }`}
                      >
                        ${tier.unitPrice}
                      </span>
                    </button>
                  );
                })}
              </div>

              {/* Rate highlight */}
              <div className="mt-3 p-3.5 rounded-xl bg-brand-orange-light/80 border border-brand-orange/30 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="text-lg" aria-hidden="true">
                    💰
                  </span>
                  <div>
                    <p className="text-xs text-slate-600 font-medium">
                      目前選擇：
                      <strong className="text-brand-navy">{currentTier.label}</strong>
                    </p>
                    <p className="text-[11px] text-amber-800 font-semibold mt-0.5">
                      ※ 提醒：以上教練費皆「不含場地租借費」
                    </p>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <span className="text-xs text-slate-500 block">每人每小時</span>
                  <span className="text-xl font-black text-brand-orange">
                    ${currentTier.unitPrice}
                  </span>
                </div>
              </div>
            </div>

            {/* Skill Level */}
            <div>
              <span className="block text-sm font-bold text-slate-700 mb-2">
                學員平均程度（柳橙教練專精新手至 3.0）
              </span>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {SKILL_LEVELS.map((level) => {
                  const isChecked = skillLevel === level.value;
                  return (
                    <label key={level.value} className="cursor-pointer">
                      <input
                        type="radio"
                        name="skillLevel"
                        value={level.value}
                        checked={isChecked}
                        onChange={() => onChangeSkillLevel(level.value)}
                        className="sr-only"
                      />
                      <div
                        className={`p-3 rounded-xl border text-xs font-bold transition-all flex items-center justify-between gap-2 min-h-[44px] ${
                          isChecked
                            ? 'border-brand-orange bg-brand-orange-light text-brand-navy'
                            : 'border-slate-200 text-slate-600 hover:border-slate-300'
                        }`}
                      >
                        <span>
                          {level.emoji} {level.displayLabel}
                        </span>
                        <CheckCircle2
                          className={`w-4 h-4 text-brand-orange shrink-0 transition-opacity ${
                            isChecked ? 'opacity-100' : 'opacity-0'
                          }`}
                        />
                      </div>
                    </label>
                  );
                })}
              </div>
            </div>
          </section>

          {/* Step 3: Contact Info */}
          <section className="bg-white rounded-2xl p-6 border border-slate-200/80 shadow-sm">
            <div className="flex items-center gap-3 mb-5">
              <span className="w-7 h-7 rounded-lg bg-brand-orange text-white font-extrabold text-sm flex items-center justify-center shrink-0 tabular-nums">
                3
              </span>
              <div>
                <h2 className="text-lg font-extrabold text-brand-navy">
                  填寫預約人聯絡資訊
                </h2>
                <p className="text-xs text-slate-500">
                  送出後將產生預約憑證，方便與柳橙教練確認球場細節
                </p>
              </div>
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                onSubmit();
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="studentName"
                    className="block text-sm font-bold text-slate-700 mb-1.5"
                  >
                    聯絡人姓名 / 暱稱 <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    type="text"
                    id="studentName"
                    value={studentName}
                    onChange={(e) => onChangeStudentName(e.target.value)}
                    placeholder="例如：陳小美"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange"
                  />
                </div>
                <div>
                  <label
                    htmlFor="studentContact"
                    className="block text-sm font-bold text-slate-700 mb-1.5"
                  >
                    手機號碼 或 LINE ID <span className="text-brand-orange">*</span>
                  </label>
                  <input
                    type="text"
                    id="studentContact"
                    value={studentContact}
                    onChange={(e) => onChangeStudentContact(e.target.value)}
                    placeholder="例如：0912-345-678 / line_id"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange"
                  />
                </div>
              </div>

              {/* Free paddle borrow */}
              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-3">
                <label
                  htmlFor="needPaddle"
                  className="flex items-center gap-2.5 cursor-pointer text-sm font-bold text-slate-700"
                >
                  <input
                    type="checkbox"
                    id="needPaddle"
                    checked={needPaddle}
                    onChange={(e) => onChangeNeedPaddle(e.target.checked)}
                    className="w-4 h-4 text-brand-orange rounded border-slate-300 focus:ring-brand-orange cursor-pointer"
                  />
                  <span>需要教練免費代借匹克球拍（依報名人數準備）</span>
                </label>
                <span className="text-[11px] font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-700 shrink-0">
                  免費提供
                </span>
              </div>

              <div>
                <label
                  htmlFor="studentNote"
                  className="block text-sm font-bold text-slate-700 mb-1.5"
                >
                  想加強的動作或球場備註（選填）
                </label>
                <textarea
                  id="studentNote"
                  rows={2}
                  value={note}
                  onChange={(e) => onChangeNote(e.target.value)}
                  placeholder="例如：我們已經自己訂好鳳山運動中心場地了，想重點練習反手截擊！"
                  className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 text-sm focus:outline-none focus:ring-2 focus:ring-brand-orange/40 focus:border-brand-orange"
                />
              </div>
            </form>
          </section>
        </div>

        {/* Right Sticky Summary Card */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="bg-white rounded-2xl shadow-lg border border-slate-200/90 overflow-hidden">
            <div className="bg-brand-navy text-white px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Receipt className="w-5 h-5 text-brand-orange" />
                <h3 className="font-extrabold text-base">預約明細與教練費試算</h3>
              </div>
              <span className="text-xs font-bold bg-white/10 px-2.5 py-1 rounded-lg tabular-nums">
                1 小時課程
              </span>
            </div>

            <div className="p-6 space-y-4">
              <dl className="space-y-3 text-sm">
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">指導教練</dt>
                  <dd className="font-bold text-brand-navy flex items-center gap-1.5">
                    <span>🍊 柳橙教練</span>
                    <span className="text-[11px] font-normal text-slate-400">
                      (新手～3.0)
                    </span>
                  </dd>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">教學據點</dt>
                  <dd className="font-bold text-brand-navy">{location}區</dd>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">預約日期</dt>
                  <dd className="font-bold text-brand-navy tabular-nums">
                    {date || '未選擇'}
                  </dd>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">上課時段</dt>
                  <dd className="font-bold text-brand-orange tabular-nums">
                    {timeSlot || '請選擇可預約時段'}
                  </dd>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">班別與人數</dt>
                  <dd className="font-bold text-brand-navy tabular-nums">
                    {currentTier.label} ({headcount}人)
                  </dd>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">學員程度</dt>
                  <dd className="font-medium text-slate-700 text-xs">
                    {currentSkillShort}
                  </dd>
                </div>
                <div className="flex justify-between items-center py-1 border-b border-slate-100">
                  <dt className="text-slate-500">球拍借用</dt>
                  <dd
                    className={`font-medium text-xs tabular-nums ${
                      needPaddle ? 'text-emerald-600' : 'text-slate-600'
                    }`}
                  >
                    {needPaddle ? `免費借拍 (${headcount} 支)` : '學員自備球拍'}
                  </dd>
                </div>
              </dl>

              {/* Fee Breakdown */}
              <div className="bg-slate-50 rounded-xl p-4 border border-slate-200/80 space-y-2 tabular-nums">
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>每人每小時單價</span>
                  <span className="font-bold text-slate-800">
                    ${currentTier.unitPrice.toLocaleString()} / 人
                  </span>
                </div>
                <div className="flex justify-between items-center text-xs text-slate-600">
                  <span>計算公式</span>
                  <span>
                    ${currentTier.unitPrice.toLocaleString()} × {headcount} 人 × 1 小時
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-200 flex justify-between items-baseline">
                  <div>
                    <span className="text-sm font-extrabold text-brand-navy">
                      教練費總計
                    </span>
                    <span className="block text-[11px] font-bold text-rose-600 mt-0.5">
                      ＊不含場地租借費
                    </span>
                  </div>
                  <div className="text-right">
                    <span className="text-2xl sm:text-3xl font-black text-brand-orange">
                      NT$ {totalPrice.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              {/* Venue fee disclaimer */}
              <div className="p-3 rounded-xl bg-amber-50 border border-amber-200/80 text-xs text-amber-800 leading-relaxed flex items-start gap-2">
                <AlertTriangle className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                <div>
                  <strong>場地費說明：</strong>
                  以上報價僅為教練指導費。學員可自行預訂球場，或由柳橙教練協助代訂（場地費依各球館實際收費由學員均攤）。
                </div>
              </div>

              <button
                type="button"
                onClick={onSubmit}
                className="w-full py-3.5 px-5 rounded-xl bg-brand-orange hover:bg-brand-orange-hover text-white font-extrabold text-base shadow-lg shadow-brand-orange/30 transition-all flex items-center justify-center gap-2 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-brand-orange"
              >
                <CheckCircle className="w-5 h-5" />
                <span>立即送出課程預約</span>
              </button>
            </div>
          </div>
        </aside>
      </div>
    </main>
  );
}
