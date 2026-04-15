import { supabase } from '../supabaseClient/supabaseClient';

export type EleganceOccasion = {
  id: number;
  name: string;
};

export const occasionsService = {
  getByServiceId: async (serviceId: number): Promise<EleganceOccasion[]> => {
    const { data, error } = await supabase
      .from('EleganceOccasion')
      .select('id:Id, name:Name')
      .eq('ServiceId', serviceId);
    if (error) throw new Error(error.message);
    return data as EleganceOccasion[];
  },
  getById: async (_serviceId: number, id: number): Promise<EleganceOccasion> => {
    const { data, error } = await supabase
      .from('EleganceOccasion')
      .select('id:Id, name:Name')
      .eq('Id', id)
      .single();
    if (error) throw new Error(error.message);
    return data as EleganceOccasion;
  },
};
