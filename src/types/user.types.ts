/**
 * User Types - User data structures
 * 
 * Types for user authentication and profile data
 */

export interface DomainDetail {
  id: number;
  description: string;
  domain: string;
}

export interface Authority {
  id: number;
  created: string;
  permission: 'READ' | 'WRITE' | 'MODIFY' | 'DELETE';
  domainDetail: DomainDetail;
}

export interface Role {
  id: number;
  name: string;
  description: string;
  operationArea: string;
  authorities: Authority[];
}

export interface Address {
  street?: string;
  number?: string;
  city?: string;
  state?: string;
  zipCode?: string;
}

export interface User {
  id: number;
  email: string;
  name: string;
  phone: string;
  cpf: string;
  totalCommissionReceivable: number;
  enabled: boolean;
  hasRating: boolean;
  created: string;
  identificationState: string | null;
  role: Role;
  confirmedEmail: boolean;
  confirmedPhone: boolean;
  completedQuestionnaire: boolean;
  address: Address | null;
  image: string | null;
}
