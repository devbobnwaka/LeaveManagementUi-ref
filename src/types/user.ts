export type User = {
  name?: string;
  email?: string;
  company?: string;
  role?: string;
  isAdmin: boolean;
  avatar?: string;
};

export type UserClaim = {
  id: string;
  email: string;
  firstName?: string;
  lastName?: string;
};
