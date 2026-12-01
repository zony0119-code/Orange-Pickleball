export type LocationId = '台中' | '台南' | '高雄' | '屏東';

export interface PricingTier {
  label: string;
  unitPrice: number;
}

export interface LocationOption {
  id: LocationId;
  name: string;
  venueHint: string;
}

export interface TimeSlotOption {
  time: string;
  defaultBooked: boolean;
}

export interface SkillLevelOption {
  value: string;
  shortLabel: string;
  emoji: string;
  displayLabel: string;
}

export interface BookingRecord {
  orderId: string;
  location: LocationId;
  date: string;
  timeSlot: string;
  headcount: number;
  planLabel: string;
  unitPrice: number;
  totalPrice: number;
  skillLevel: string;
  studentName: string;
  studentContact: string;
  needPaddle: boolean;
  note: string;
  createdAt: string;
}

export const PRICING_TIERS: Record<number, PricingTier> = {
  1: { label: '1 對 1 私人指導', unitPrice: 800 },
  2: { label: '1 對 2 雙人精緻班', unitPrice: 650 },
  3: { label: '1 對 3 三人小班', unitPrice: 500 },
  4: { label: '1 對 4 四人標準班', unitPrice: 400 },
  5: { label: '1 對 5 五人團體班', unitPrice: 350 },
  6: { label: '1 對 6 六人團體班', unitPrice: 300 },
  7: { label: '1 對 7 七人團體班', unitPrice: 300 },
  8: { label: '1 對 8 八人滿編班', unitPrice: 250 },
};

export const LOCATIONS: LocationOption[] = [
  {
    id: '台中',
    name: '台中',
    venueHint: '台中據點：北屯/西屯風雨匹克球場或國民運動中心（可依學員方便協調）',
  },
  {
    id: '台南',
    name: '台南',
    venueHint: '台南據點：永康/東區室內羽匹共用場館或市立匹克球場',
  },
  {
    id: '高雄',
    name: '高雄',
    venueHint: '高雄據點：鳳山運動園區/左營室內匹克球場（主力巡迴區）',
  },
  {
    id: '屏東',
    name: '屏東',
    venueHint: '屏東據點：屏東市國民運動中心或縣立風雨球場',
  },
];

export const TIME_SLOTS: TimeSlotOption[] = [
  { time: '09:00 - 10:00', defaultBooked: false },
  { time: '10:00 - 11:00', defaultBooked: true },
  { time: '14:00 - 15:00', defaultBooked: false },
  { time: '15:30 - 16:30', defaultBooked: false },
  { time: '19:00 - 20:00', defaultBooked: true },
  { time: '20:00 - 21:00', defaultBooked: false },
];

export const SKILL_LEVELS: SkillLevelOption[] = [
  {
    value: '零基礎新手（完全沒打過）',
    shortLabel: '零基礎新手',
    emoji: '🌱',
    displayLabel: '零基礎新手（完全沒打過）',
  },
  {
    value: '初學入門（剛學會發球與計分）',
    shortLabel: '初學入門',
    emoji: '🎾',
    displayLabel: '初學入門（剛學會發球與計分）',
  },
  {
    value: '2.0 - 2.5 進階（想練丁克與截擊）',
    shortLabel: '2.0 - 2.5 進階',
    emoji: '🔥',
    displayLabel: '2.0 - 2.5 進階（丁克與截擊）',
  },
  {
    value: '目標 3.0 實戰（雙打跑位與戰術）',
    shortLabel: '目標 3.0 實戰',
    emoji: '🏆',
    displayLabel: '目標 3.0 實戰（雙打跑位戰術）',
  },
];

export const STORAGE_KEY = 'orange_pickleball_bookings_v1';

export function getTomorrowDateString(): string {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const yyyy = tomorrow.getFullYear();
  const mm = String(tomorrow.getMonth() + 1).padStart(2, '0');
  const dd = String(tomorrow.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

export function formatBookingForLine(booking: BookingRecord): string {
  return [
    '🍊【柳橙匹克 Orange Pickleball 預約單】',
    `訂單編號：${booking.orderId}`,
    `教學據點：${booking.location}`,
    `預約時間：${booking.date} (${booking.timeSlot})`,
    `課程方案：${booking.planLabel} (${booking.headcount}人)`,
    `學員程度：${booking.skillLevel}`,
    `球拍需求：${booking.needPaddle ? `需免費代借 ${booking.headcount} 支` : '自備球拍'}`,
    `聯絡資訊：${booking.studentName} (${booking.studentContact})`,
    `教練費用：NT$ ${booking.totalPrice.toLocaleString()} ($${booking.unitPrice}/人，不含場地費)`,
    booking.note ? `備註事項：${booking.note}` : '',
  ]
    .filter(Boolean)
    .join('\n');
}
