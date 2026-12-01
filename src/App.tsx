import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { BookingView } from './components/BookingView';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import {
  CancelConfirmModal,
  PriceTableModal,
  SuccessModal,
} from './components/Modals';
import { RecordsView } from './components/RecordsView';
import {
  BookingRecord,
  LocationId,
  PRICING_TIERS,
  SKILL_LEVELS,
  STORAGE_KEY,
  TIME_SLOTS,
  formatBookingForLine,
  getTomorrowDateString,
} from './types/booking';

function loadInitialBookings(defaultDate: string): BookingRecord[] {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved) as BookingRecord[];
    }
    const seed: BookingRecord[] = [
      {
        orderId: 'OP-882410',
        location: '高雄',
        date: defaultDate,
        timeSlot: '10:00 - 11:00',
        headcount: 4,
        planLabel: '1 對 4 四人標準班',
        unitPrice: 400,
        totalPrice: 1600,
        skillLevel: '初學入門（剛學會發球與計分）',
        studentName: '林同學（範例預約）',
        studentContact: 'LINE: pickle_fun88',
        needPaddle: true,
        note: '4位都是第一次接觸匹克球，希望能體驗基本規則與雙打樂趣！',
        createdAt: new Date().toLocaleString('zh-TW'),
      },
    ];
    localStorage.setItem(STORAGE_KEY, JSON.stringify(seed));
    return seed;
  } catch {
    return [];
  }
}

export default function App() {
  const tomorrow = useMemo(() => getTomorrowDateString(), []);

  const [activeTab, setActiveTab] = useState<'booking' | 'records'>('booking');
  const [bookings, setBookings] = useState<BookingRecord[]>(() =>
    loadInitialBookings(tomorrow)
  );

  const [location, setLocation] = useState<LocationId>('高雄');
  const [date, setDate] = useState<string>(tomorrow);
  const [timeSlot, setTimeSlot] = useState<string>('09:00 - 10:00');
  const [headcount, setHeadcount] = useState<number>(1);
  const [skillLevel, setSkillLevel] = useState<string>(SKILL_LEVELS[0].value);
  const [studentName, setStudentName] = useState<string>('');
  const [studentContact, setStudentContact] = useState<string>('');
  const [needPaddle, setNeedPaddle] = useState<boolean>(true);
  const [note, setNote] = useState<string>('');

  const [isPriceTableOpen, setIsPriceTableOpen] = useState<boolean>(false);
  const [successBooking, setSuccessBooking] = useState<BookingRecord | null>(
    null
  );
  const [pendingCancelId, setPendingCancelId] = useState<string | null>(null);

  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Persist bookings
  const persistBookings = useCallback((nextBookings: BookingRecord[]) => {
    setBookings(nextBookings);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(nextBookings));
    } catch {
      // Ignore storage quota errors
    }
  }, []);

  // Ensure selected timeSlot stays valid when date, location, or bookings change
  useEffect(() => {
    const userBookedSlots = bookings
      .filter((b) => b.location === location && b.date === date)
      .map((b) => b.timeSlot);

    const isSlotAvailable = (slotTime: string) => {
      const slot = TIME_SLOTS.find((s) => s.time === slotTime);
      return Boolean(
        slot && !slot.defaultBooked && !userBookedSlots.includes(slot.time)
      );
    };

    if (!isSlotAvailable(timeSlot)) {
      const firstAvailable = TIME_SLOTS.find(
        (s) => !s.defaultBooked && !userBookedSlots.includes(s.time)
      );
      setTimeSlot(firstAvailable ? firstAvailable.time : '');
    }
  }, [location, date, bookings, timeSlot]);

  const handleSwitchTab = (tab: 'booking' | 'records') => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCopyBooking = async (booking: BookingRecord) => {
    const text = formatBookingForLine(booking);
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
        showToast('已複製預約明細！可直接貼上到 LINE 傳給柳橙教練');
        return;
      }
    } catch {
      // Fallback to execCommand below
    }

    const helper = document.createElement('textarea');
    helper.value = text;
    helper.style.position = 'fixed';
    helper.style.opacity = '0';
    document.body.appendChild(helper);
    helper.select();
    try {
      document.execCommand('copy');
      showToast('已複製預約明細！可直接貼上到 LINE 傳給柳橙教練');
    } catch {
      showToast('複製失敗，請手動選取複製');
    } finally {
      document.body.removeChild(helper);
    }
  };

  const handleSubmitBooking = () => {
    if (!date) {
      showToast('請選擇上課日期！');
      return;
    }
    if (!timeSlot) {
      showToast('請選擇一個可預約的上課時段！');
      return;
    }
    if (!studentName.trim()) {
      showToast('請填寫聯絡人姓名或暱稱！');
      document.getElementById('studentName')?.focus();
      return;
    }
    if (!studentContact.trim()) {
      showToast('請填寫手機號碼或 LINE ID 以便教練聯繫！');
      document.getElementById('studentContact')?.focus();
      return;
    }

    const tier = PRICING_TIERS[headcount];
    const totalPrice = tier.unitPrice * headcount;
    const randomCode = Math.floor(100000 + Math.random() * 900000);

    const newBooking: BookingRecord = {
      orderId: `OP-${randomCode}`,
      location,
      date,
      timeSlot,
      headcount,
      planLabel: tier.label,
      unitPrice: tier.unitPrice,
      totalPrice,
      skillLevel,
      studentName: studentName.trim(),
      studentContact: studentContact.trim(),
      needPaddle,
      note: note.trim(),
      createdAt: new Date().toLocaleString('zh-TW'),
    };

    const nextBookings = [newBooking, ...bookings];
    persistBookings(nextBookings);
    setSuccessBooking(newBooking);
  };

  const handleExecuteCancel = () => {
    if (!pendingCancelId) return;
    const nextBookings = bookings.filter((b) => b.orderId !== pendingCancelId);
    persistBookings(nextBookings);
    setPendingCancelId(null);
    showToast('已取消該筆課程預約');
  };

  return (
    <div className="min-h-screen pb-16 flex flex-col">
      <Header
        activeTab={activeTab}
        recordCount={bookings.length}
        onSwitchTab={handleSwitchTab}
        onOpenPriceTable={() => setIsPriceTableOpen(true)}
      />

      <div className="flex-1">
        {activeTab === 'booking' ? (
          <>
            <HeroSection />
            <BookingView
              location={location}
              date={date}
              minDate={tomorrow}
              timeSlot={timeSlot}
              headcount={headcount}
              skillLevel={skillLevel}
              studentName={studentName}
              studentContact={studentContact}
              needPaddle={needPaddle}
              note={note}
              bookings={bookings}
              onSelectLocation={setLocation}
              onChangeDate={setDate}
              onSelectTimeSlot={setTimeSlot}
              onSelectHeadcount={setHeadcount}
              onChangeSkillLevel={setSkillLevel}
              onChangeStudentName={setStudentName}
              onChangeStudentContact={setStudentContact}
              onChangeNeedPaddle={setNeedPaddle}
              onChangeNote={setNote}
              onOpenPriceTable={() => setIsPriceTableOpen(true)}
              onSubmit={handleSubmitBooking}
            />
          </>
        ) : (
          <RecordsView
            bookings={bookings}
            onGoToBooking={() => handleSwitchTab('booking')}
            onCopyOrder={handleCopyBooking}
            onPromptCancel={setPendingCancelId}
          />
        )}
      </div>

      {/* Modals */}
      <PriceTableModal
        isOpen={isPriceTableOpen}
        onClose={() => setIsPriceTableOpen(false)}
      />

      <SuccessModal
        booking={successBooking}
        onClose={() => setSuccessBooking(null)}
        onCopyOrder={handleCopyBooking}
        onViewRecords={() => {
          setSuccessBooking(null);
          handleSwitchTab('records');
        }}
      />

      <CancelConfirmModal
        orderId={pendingCancelId}
        onClose={() => setPendingCancelId(null)}
        onConfirm={handleExecuteCancel}
      />

      {/* Toast Notification */}
      <div
        role="status"
        aria-live="polite"
        className={`fixed bottom-5 right-5 bg-brand-navy text-white px-4 py-3 rounded-xl shadow-xl border border-slate-700 text-xs sm:text-sm font-bold flex items-center gap-2.5 transition-all duration-300 z-50 ${
          toastVisible
            ? 'translate-y-0 opacity-100'
            : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <span className="w-2 h-2 rounded-full bg-brand-orange shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
}
