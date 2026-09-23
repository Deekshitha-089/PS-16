export interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  image: string;
  maxGuests: number;
  beds: string;
  size: number;
  totalRooms: number;
  availableRooms: number;
  description: string;
}