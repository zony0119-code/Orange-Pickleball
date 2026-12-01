import { ClipboardCheck, Copy, Plus, Trash2 } from 'lucide-react';
import { BookingRecord } from '../types/booking';

interface RecordsViewProps {
  bookings: BookingRecord[];
  onGoToBooking: () => void;
  onCopyOrder: (booking: BookingRecord) => void;
  onPromptCancel: (orderId: string) => void;
}

export function RecordsView({
  bookings,
  onGoToBooking,
  onCopyOrder,
  onPromptCancel,
}: RecordsViewProps) {
  return (
    <main className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-6 rounded-2xl shadow-sm border border-slate-200/80">
        <div>
          <h1 className="text-xl sm:text-2xl font-black text-brand-navy flex items-center gap-2">
            <ClipboardCheck className="w-6 h-6 text-brand-orange shrink-0" />
            <span>我的課程預約紀錄</span>
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-1">
            可一鍵複製預約明細傳送給「柳橙教練」LINE 確認球場與匯款資訊
          </p>
        </div>
        <button
          type="button"
          onClick={onGoToBooking}
          className="px-4 py-2.5 rounded-xl bg-brand-navy hover:bg-slate-800 text-white text-xs sm:text-sm font-bold transition-colors flex items-center gap-1.5 self-start sm:self-auto whitespace-nowrap shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>新增其他預約</span>
        </button>
      </div>

      {bookings.length === 0 ? (
        <div className="bg-white rounded-2xl p-12 text-center border border-slate-200">
          <div className="w-16 h-16 rounded-2xl bg-brand-orange-light text-brand-orange mx-auto flex items-center justify-center mb-4 text-3xl">
            🍊
          </div>
          <h2 className="text-lg font-extrabold text-brand-navy">
            目前尚無任何課程預約紀錄
          </h2>
          <p className="text-xs text-slate-500 mt-1 mb-5">
            快來預約柳橙教練的匹克球課程，體驗揮拍樂趣吧！
          </p>
          <button
            type="button"
            onClick={onGoToBooking}
            className="px-5 py-2.5 rounded-xl bg-brand-orange text-white text-sm font-bold hover:bg-brand-orange-hover transition-colors"
          >
            前往預約課程
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {bookings.map((item) => (
            <article
              key={item.orderId}
              className="bg-white rounded-2xl p-5 sm:p-6 shadow-sm border border-slate-200/90 hover:border-brand-orange/40 transition-all"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-slate-100">
                <div className="flex flex-wrap items-center gap-2.5 text-xs">
                  <span className="px-2.5 py-1 rounded-lg bg-brand-navy text-white font-extrabold">
                    {item.location}據點
                  </span>
                  <span className="font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-1 rounded-lg">
                    #{item.orderId}
                  </span>
                  <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg border border-emerald-200">
                    已送出預約
                  </span>
                </div>
                <span className="text-xs text-slate-400 tabular-nums">
                  建立時間：{item.createdAt}
                </span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-12 gap-4 py-4 items-center">
                <div className="md:col-span-8 space-y-2 text-sm">
                  <div className="flex flex-wrap items-center gap-x-6 gap-y-1">
                    <p className="font-extrabold text-brand-navy text-base tabular-nums">
                      📅 {item.date}{' '}
                      <span className="text-brand-orange ml-1">{item.timeSlot}</span>
                    </p>
                    <p className="font-bold text-slate-700 tabular-nums">
                      👥 {item.planLabel}（共 {item.headcount} 人）
                    </p>
                  </div>
                  <p className="text-xs text-slate-600">
                    <strong>學員程度：</strong>
                    {item.skillLevel} <span aria-hidden="true">｜</span>{' '}
                    <strong>球拍借用：</strong>
                    {item.needPaddle ? `免費借拍 ${item.headcount} 支` : '自備球拍'}
                  </p>
                  <p className="text-xs text-slate-600">
                    <strong>聯絡人：</strong>
                    {item.studentName}（{item.studentContact}）
                  </p>
                  {item.note && (
                    <p className="text-xs text-slate-500 bg-slate-50 p-2.5 rounded-lg border border-slate-100">
                      備註：{item.note}
                    </p>
                  )}
                </div>

                <div className="md:col-span-4 md:text-right bg-brand-orange-light/60 p-4 rounded-xl border border-brand-orange/20 tabular-nums">
                  <span className="text-xs text-slate-500 block">
                    每人 ${item.unitPrice.toLocaleString()} × {item.headcount} 人
                  </span>
                  <span className="text-2xl font-black text-brand-orange">
                    NT$ {item.totalPrice.toLocaleString()}
                  </span>
                  <span className="block text-[11px] font-bold text-rose-600 mt-0.5">
                    ＊不含場地租借費
                  </span>
                </div>
              </div>

              <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-end gap-2.5">
                <button
                  type="button"
                  onClick={() => onCopyOrder(item)}
                  className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5" />
                  <span>複製預約明細 (傳給教練)</span>
                </button>
                <button
                  type="button"
                  onClick={() => onPromptCancel(item.orderId)}
                  className="px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-bold flex items-center gap-1.5 transition-colors whitespace-nowrap"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>取消預約</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
}
