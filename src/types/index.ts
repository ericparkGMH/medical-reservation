export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  description: string;
  color: string;
}

export interface TimeSlot {
  id: string;
  doctorId: string;
  date: string;
  startTime: string;
  endTime: string;
  available: boolean;
}

export interface AppointmentSuggestion {
  slot: TimeSlot;
  doctor: Doctor;
}

export interface BookedAppointment {
  id: string;
  patientName: string;
  slot: TimeSlot;
  doctor: Doctor;
  symptoms: string;
  status: 'confirmed';
  createdAt: string;
}

export interface AppointmentRequest {
  specialty: string | null;
  preferredDate: string | null;
  preferredTime: 'morning' | 'afternoon' | 'evening' | null;
  symptoms: string;
  urgency: 'urgent' | 'normal' | 'flexible';
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
  suggestions?: AppointmentSuggestion[];
  bookedAppointment?: BookedAppointment;
}
