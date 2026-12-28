export enum Provider {
  local,
  google,
}
export interface IUser {
  readonly id: string;
  first_name: string;
  last_name: string;
  username: string;
  full_name?: string;
  email: string;
  password?: string;
  phone: string;
  email_verified: boolean;
  provider: Provider;
  provider_id?: string;
  avatar_url?: string;
  createdAt?: string;
  updateAt?: string;
}

export interface AuthResponse {
  token: string;
}
