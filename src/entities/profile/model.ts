export type OrderItem = {
  id?: number | string;
  track_code?: string;
  status?: string;
  weight?: number | string;
  price?: number | string;
  created_at?: string;
  updated_at?: string;
  [key: string]: unknown;
};

export type OrdersResponse = {
  data?: OrderItem[];
  orders?: OrderItem[];
  [key: string]: unknown;
};
