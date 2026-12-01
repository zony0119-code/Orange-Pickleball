import { useEffect } from 'react';
import { AlertCircle, Check, ClipboardList, Copy, Trash2, X } from 'lucide-react';
import { BookingRecord, PRICING_TIERS } from '../types/booking';

interface PriceTableModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PriceTableModal({ isOpen, onClose }: PriceTableModalProps) {
  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-brand-navy/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="price-table-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-brand-navy text-white px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl" aria-hidden="true">
              🍊
            </span>
            <h3 id="price-table-title" className="font-extrabold text-base">
              柳橙匹克｜1～8 人課程收費標準
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="關閉價目表"
            className="text-slate-400 hover:text-white p-1 rounded-lg"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6">
          <div className="overflow-hidden rounded-xl border border-slate-200">
            <table className="w-full text-left border-collapse text-sm tabular-nums">
              <thead>
                <tr className="bg-slate-100 text-slate-700 font-bold text-xs">
                  <th className="py-3 px-4">班別人數</th>
                  <th className="py-3 px-4">每人單價 / 小時</th>
                  <th className="py-3 px-4 text-right">教練費總計 / 小時</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-xs sm:text-sm">
                {Object.entries(PRICING_TIERS).map(([numStr, tier]) => {
                  const num = Number(numStr);
                  const total = tier.unitPrice * num;
                  return (
                    <tr key={num} className="hover:bg-orange-50/50">
                      <td className="py-2.5 px-4 font-bold text-brand-navy">
                        {tier.label}
                      </td>
                      <td className="py-2.5 px-4 font-extrabold text-brand-orange">
                        ${tier.unitPrice.toLocaleString()} / 人
                      </td>
                      <td className="py-2.5 px-4 text-right font-bold text-slate-700">
                        ${total.toLocaleString()}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-4 p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs text-rose-700 font-medium flex items-center gap-2">
            <AlertCircle className="w-4 h-4 shrink-0" />
            <span>
              所有方案單堂皆為 1 小時，且<strong>不含場地租借費</strong>。
            </span>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="mt-5 w-full py-2.5 rounded-xl bg-brand-orange text-white font-bold text-sm hover:bg-brand-orange-hover transition-colors"
          >
            我知道了，返回預約
          </button>
        </div>
      </div>
    </div>
  );
}

interface SuccessModalProps {
  booking: BookingRecord | null;
  onClose: () => void;
  onCopyOrder: (booking: BookingRecord) => void;
  onViewRecords: () => void;
}

export function SuccessModal({
  booking,
  onClose,
  onCopyOrder,
  onViewRecords,
}: SuccessModalProps) {
  useEffect(() => {
    if (!booking) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [booking, onClose]);

  if (!booking) return null;

  return (
    <div
      className="fixed inset-0 bg-brand-navy/70 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="success-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="bg-gradient-to-r from-brand-orange to-amber-500 text-white p-6 text-center">
          <div className="w-14 h-14 rounded-full bg-white text-brand-orange mx-auto flex items-center justify-center shadow-md mb-3">
            <Check className="w-8 h-8 stroke-[3]" />
          </div>
          <h3 id="success-modal-title" className="text-xl font-black">
            預約申請已送出！
          </h3>
          <p className="text-xs text-orange-100 mt-1">
            預約編號：
            <span className="font-mono font-bold underline">{booking.orderId}</span>
          </p>
        </div>

        <div className="p-6 space-y-4">
          <div className="bg-slate-50 rounded-xl p-4 border border-slate-200 text-xs space-y-2 tabular-nums">
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">教學據點：</span>
              <strong className="text-brand-navy">{booking.location}</strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">日期時段：</span>
              <strong className="text-brand-navy">
                {booking.date} ({booking.timeSlot})
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">課程人數：</span>
              <strong className="text-brand-navy">
                {booking.planLabel} ({booking.headcount}人)
              </strong>
            </div>
            <div className="flex justify-between gap-2">
              <span className="text-slate-500">聯絡資訊：</span>
              <strong className="text-brand-navy text-right">
                {booking.studentName} / {booking.studentContact}
              </strong>
            </div>
            <div className="pt-2 border-t border-slate-200 flex justify-between items-center">
              <span className="text-slate-600 font-bold">
                教練費總計 (不含場地費)：
              </span>
              <strong className="text-base font-black text-brand-orange">
                NT$ {booking.totalPrice.toLocaleString()}
              </strong>
            </div>
          </div>

          <p className="text-xs text-slate-500 text-center leading-relaxed">
            你可以直接複製下方預約訊息傳給柳橙教練 LINE，或前往「我的預約紀錄」隨時查看。
          </p>

          <div className="grid grid-cols-2 gap-2.5 pt-1">
            <button
              type="button"
              onClick={() => onCopyOrder(booking)}
              className="py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <Copy className="w-4 h-4 shrink-0" />
              <span>複製 LINE 確認訊息</span>
            </button>
            <button
              type="button"
              onClick={onViewRecords}
              className="py-2.5 px-3 rounded-xl bg-brand-navy hover:bg-slate-800 text-white font-bold text-xs flex items-center justify-center gap-1.5 transition-colors"
            >
              <ClipboardList className="w-4 h-4 shrink-0" />
              <span>查看我的預約</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

interface CancelConfirmModalProps {
  orderId: string | null;
  onClose: () => void;
  onConfirm: () => void;
}

export function CancelConfirmModal({
  orderId,
  onClose,
  onConfirm,
}: CancelConfirmModalProps) {
  useEffect(() => {
    if (!orderId) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [orderId, onClose]);

  if (!orderId) return null;

  return (
    <div
      className="fixed inset-0 bg-brand-navy/60 backdrop-blur-xs flex items-center justify-center p-4 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cancel-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-sm w-full p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mb-4">
          <Trash2 className="w-6 h-6" />
        </div>
        <h3 id="cancel-modal-title" className="text-lg font-extrabold text-brand-navy">
          確定要取消這筆預約嗎？
        </h3>
        <p className="text-xs text-slate-500 mt-2 leading-relaxed">
          取消後該時段將重新釋出（編號{' '}
          <span className="font-mono font-bold text-slate-700">{orderId}</span>
          ），且此操作無法復原。
        </p>
        <div className="flex justify-end gap-2.5 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 hover:bg-slate-100 transition-colors"
          >
            保留預約
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-rose-600 hover:bg-rose-700 text-white transition-colors"
          >
            確定取消
          </button>
        </div>
      </div>
    </div>
  );
}
