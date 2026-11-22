export interface RegisterAccount {
  name: string
  email: string
  password: string
  consent: boolean
  phone?: string
}

export interface RegisteredAccount {
  id: string
  email: string
}

export interface VerifyEmail {
  email: string
  code: string
}

export interface LoginAccount {
  email: string
  password: string
}

export interface AuthToken {
  token: string
}

export interface PasswordChange {
  code: string
  current_password: string
  new_password: string
}

export interface ForgotPassword {
  email: string
}

export interface ResetPassword {
  email: string
  code: string
  new_password: string
}
