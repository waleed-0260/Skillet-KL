export interface CartItem {
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  category: string;
}

export interface Dish {
  id: string;
  name: string;
  description: string;
  price: number;
  supplement?: number;
  supplementLabel?: string;
  image: string;
  category: string;
  badge?: string;
}

export interface Course {
  label: string;
  items: Dish[];
}

export interface SetMenu {
  id: string;
  name: string;
  pricePerPerson: number;
  description: string;
  courses: Course[];
  beveragePairings?: BeveragePairing[];
  image: string;
}

export interface BeveragePairing {
  label: string;
  price: number;
}
