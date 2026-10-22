
export interface LoginRequest {
  email: string;
  password: string;
}


export interface RegisterRequest {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}


export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
}

export interface UserInfo {
  email: string;
  roles: string[];
}
