import { Doctor, TimeSlot } from '@/types';

export const doctors: Doctor[] = [
  { id: 'dr1', name: '김민준', specialty: '내과', description: '소화기·호흡기 전문', color: 'blue' },
  { id: 'dr2', name: '이수진', specialty: '내과', description: '순환기·내분비 전문', color: 'indigo' },
  { id: 'dr3', name: '박지호', specialty: '피부과', description: '피부질환·미용 전문', color: 'pink' },
  { id: 'dr4', name: '최현아', specialty: '정형외과', description: '관절·척추 전문', color: 'orange' },
  { id: 'dr5', name: '정우성', specialty: '소아과', description: '소아·청소년 전문', color: 'green' },
  { id: 'dr6', name: '한미래', specialty: '이비인후과', description: '귀·코·목 전문', color: 'purple' },
];

function slotHash(seed: string): number {
  let h = 0;
  for (let i = 0; i < seed.length; i++) {
    h = Math.imul(31, h) + seed.charCodeAt(i) | 0;
  }
  return Math.abs(h);
}

function generateSlots(): TimeSlot[] {
  const slots: TimeSlot[] = [];
  const today = new Date();

  for (let dayOffset = 1; dayOffset <= 14; dayOffset++) {
    const d = new Date(today);
    d.setDate(today.getDate() + dayOffset);
    if (d.getDay() === 0) continue;

    const dateStr = d.toISOString().split('T')[0];
    const dayOfWeek = d.getDay();
    const isMonday = dayOfWeek === 1;
    const isSaturday = dayOfWeek === 6;

    // 점심 12:30~13:30, 월 ~18:00, 화~금 ~17:00, 토 09:00~13:00
    const times = isSaturday
      ? ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '12:30']
      : isMonday
      ? ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30']
      : ['09:00', '09:30', '10:00', '10:30', '11:00', '11:30', '12:00', '13:30', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30'];

    for (const doctor of doctors) {
      for (const time of times) {
        const [h, m] = time.split(':').map(Number);
        const endH = m === 30 ? h + 1 : h;
        const endM = m === 30 ? '00' : '30';
        const id = `${doctor.id}-${dateStr}-${time}`;
        const available = slotHash(id) % 10 > 2; // ~70% available

        slots.push({
          id,
          doctorId: doctor.id,
          date: dateStr,
          startTime: time,
          endTime: `${String(endH).padStart(2, '0')}:${endM}`,
          available,
        });
      }
    }
  }
  return slots;
}

export const timeSlots: TimeSlot[] = generateSlots();

export function getAvailableSlots(
  specialty?: string | null,
  date?: string | null,
  preferredTime?: 'morning' | 'afternoon' | 'evening' | null
): Array<{ slot: TimeSlot; doctor: Doctor }> {
  const specialtyMap: Record<string, string> = {
    '감기': '이비인후과',
    '콧물': '이비인후과',
    '인후': '이비인후과',
    '목': '이비인후과',
    '귀': '이비인후과',
    '피부': '피부과',
    '여드름': '피부과',
    '발진': '피부과',
    '무릎': '정형외과',
    '허리': '정형외과',
    '관절': '정형외과',
    '뼈': '정형외과',
    '어린이': '소아과',
    '아이': '소아과',
    '소아': '소아과',
    '복통': '내과',
    '위': '내과',
    '소화': '내과',
    '혈압': '내과',
    '당뇨': '내과',
  };

  let targetSpecialty = specialty;
  if (specialty && !doctors.some(d => d.specialty === specialty)) {
    const matched = Object.entries(specialtyMap).find(([k]) =>
      specialty.includes(k)
    );
    if (matched) targetSpecialty = matched[1];
  }

  const filteredDoctors = targetSpecialty
    ? doctors.filter(d => d.specialty === targetSpecialty)
    : doctors;

  const doctorIds = new Set(filteredDoctors.map(d => d.id));

  const filtered = timeSlots.filter(slot => {
    if (!slot.available) return false;
    if (!doctorIds.has(slot.doctorId)) return false;
    if (date && slot.date !== date) return false;

    if (preferredTime) {
      const h = parseInt(slot.startTime.split(':')[0]);
      if (preferredTime === 'morning' && (h < 9 || h >= 13)) return false;
      if (preferredTime === 'afternoon' && (h < 13 || h >= 18)) return false;
      if (preferredTime === 'evening' && h < 17) return false;
    }
    return true;
  });

  return filtered.slice(0, 6).map(slot => ({
    slot,
    doctor: doctors.find(d => d.id === slot.doctorId)!,
  }));
}

export function getDoctorById(id: string): Doctor | undefined {
  return doctors.find(d => d.id === id);
}
