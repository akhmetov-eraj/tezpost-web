export type AuthTokenResponse = {
  token?: string;
  access_token?: string;
  bearer_token?: string;
  type?: string;
  message?: string;
  [key: string]: unknown;
};

export type UserProfile = {
  id?: number | string;
  name?: string;
  phone?: string;
  avatar?: string;
  direction_id?: number;
  district_id?: number;
  [key: string]: unknown;
};

export type SendSmsRequest = {
  phone: string;
};

export type NumberCheckRequest = {
  phone: string;
  confirm_code: number | string;
};

export type LoginRequest = {
  phone: string;
  password: string;
};
