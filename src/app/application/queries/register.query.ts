export interface RegisterQuery {
  companyName?: string;
  firstName: string;
  lastName: string;
  address?: string;
  city?: string;
  country: string;
  state?: string;
  zipcode?: string;
  phone: string;
  email: string;
  userName: string;
  password: string;
  confirmPassword: string;
  referralId?: string;
  termsAndCondition: boolean;
}