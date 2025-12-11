import type { UserClaim } from "@/types/user";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const parseUserFromToken = (tokenClaims: any): UserClaim => {
  return {
    id: tokenClaims.user_id,
    email: tokenClaims.email,
    firstName: tokenClaims.first_name,
    lastName: tokenClaims.last_name,
  };
};
