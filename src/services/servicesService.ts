import { supabase } from '../supabaseClient/supabaseClient';

export type EleganceService = {
  id: number;
  name: string;
};

export const servicesService = {
  getAll: async (): Promise<EleganceService[]> => {
    const { data, error } = await supabase
      .from('EleganceService')
      .select('id:Id, name:Name');
    if (error) throw new Error(error.message);
    return data as EleganceService[];
  },
  getById: async (id: number): Promise<EleganceService> => {
    const { data, error } = await supabase
      .from('EleganceService')
      .select('id:Id, name:Name')
      .eq('Id', id)
      .single();
    if (error) throw new Error(error.message);
    return data as EleganceService;
  },
};
