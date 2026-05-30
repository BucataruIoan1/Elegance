import { supabase } from '../supabaseClient/supabaseClient';

export type EleganceAppointment = {
  id: number;
  serviceId: number;
  occasionId: number;
  dateAppointment: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  details: string | null;
};

export type EleganceCreateAppointmentRequest = {
  serviceId: number;
  occasionId: number;
  dateAppointment: string;
  firstName: string;
  lastName: string;
  phone: string | null;
  details: string | null;
  isGdprAccepted: boolean;
};

export type EleganceAppointmentDayAvailability = {
  date: string;
  totalSlots: number;
  bookedSlots: number;
  isFullyBooked: boolean;
};

export type EleganceAppointmentCount = {
  total: number;
};

export type EleganceUpdateAppointmentRequest = {
  occasionId?: number | null;
  dateAppointment?: string | null;
};

const TOTAL_SLOTS_PER_DAY = 9;

const selectFields = 'id:Id, serviceId:ServiceId, occasionId:OccasionId, dateAppointment:DateAppointment, firstName:FirstName, lastName:LastName, phone:Phone, details:Details';

export const appointmentsService = {
  getByServiceId: async (serviceId: number): Promise<EleganceAppointment[]> => {
    const { data, error } = await supabase
      .from('EleganceAppointment')
      .select(selectFields)
      .eq('ServiceId', serviceId);
    if (error) throw new Error(error.message);
    return data as EleganceAppointment[];
  },

  countByServiceId: async (serviceId: number): Promise<number> => {
    const { count, error } = await supabase
      .from('EleganceAppointment')
      .select('*', { count: 'exact', head: true })
      .eq('ServiceId', serviceId);
    if (error) throw new Error(error.message);
    return count ?? 0;
  },

  update: async (
    serviceId: number,
    id: number,
    request: EleganceUpdateAppointmentRequest,
  ): Promise<EleganceAppointment> => {
    const updateFields: Record<string, unknown> = {};
    if (request.occasionId !== undefined && request.occasionId !== null) {
      updateFields.OccasionId = request.occasionId;
    }
    if (request.dateAppointment !== undefined && request.dateAppointment !== null) {
      updateFields.DateAppointment = request.dateAppointment;
    }

    const { data, error } = await supabase
      .from('EleganceAppointment')
      .update(updateFields)
      .eq('Id', id)
      .eq('ServiceId', serviceId)
      .select(selectFields)
      .single();
    if (error) throw new Error(error.message);
    return data as EleganceAppointment;
  },

  delete: async (serviceId: number, id: number): Promise<void> => {
    const { error } = await supabase
      .from('EleganceAppointment')
      .delete()
      .eq('Id', id)
      .eq('ServiceId', serviceId);
    if (error) throw new Error(error.message);
  },

  getByServiceIdAndDate: async (serviceId: number, date: string): Promise<EleganceAppointment[]> => {
    const dayStart = `${date}T00:00:00`;
    const dayEnd = `${date}T23:59:59`;

    const { data, error } = await supabase
      .from('EleganceAppointment')
      .select(selectFields)
      .eq('ServiceId', serviceId)
      .gte('DateAppointment', dayStart)
      .lte('DateAppointment', dayEnd);
    if (error) throw new Error(error.message);
    return data as EleganceAppointment[];
  },

  getDayAvailability: async (
    serviceId: number,
    from: string,
    to: string,
  ): Promise<EleganceAppointmentDayAvailability[]> => {
    const rangeStart = `${from}T00:00:00`;
    const rangeEnd = `${to}T23:59:59`;

    const { data, error } = await supabase
      .from('EleganceAppointment')
      .select('DateAppointment')
      .eq('ServiceId', serviceId)
      .gte('DateAppointment', rangeStart)
      .lte('DateAppointment', rangeEnd);
    if (error) throw new Error(error.message);

    const countByDay: Record<string, number> = {};
    for (const row of data ?? []) {
      const raw = (row as { DateAppointment: string }).DateAppointment;
      const dayKey = typeof raw === 'string' && raw.length >= 10 ? raw.slice(0, 10) : '';
      if (!dayKey) continue;
      countByDay[dayKey] = (countByDay[dayKey] ?? 0) + 1;
    }

    return Object.entries(countByDay).map(([date, bookedSlots]) => ({
      date,
      totalSlots: TOTAL_SLOTS_PER_DAY,
      bookedSlots,
      isFullyBooked: bookedSlots >= TOTAL_SLOTS_PER_DAY,
    }));
  },

  create: async (request: EleganceCreateAppointmentRequest): Promise<EleganceAppointment> => {
    const { data, error } = await supabase
      .from('EleganceAppointment')
      .insert({
        ServiceId: request.serviceId,
        OccasionId: request.occasionId,
        DateAppointment: request.dateAppointment,
        FirstName: request.firstName,
        LastName: request.lastName,
        Phone: request.phone,
        Details: request.details,
        IsGdprAccepted: request.isGdprAccepted,
      })
      .select(selectFields)
      .single();
    if (error) throw new Error(error.message);
    return data as EleganceAppointment;
  },
};
