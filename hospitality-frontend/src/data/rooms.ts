export type RoomStatus = "AVAILABLE" | "LIMITED" | "RESERVED";

export interface Room {
  id: number;
  name: string;
  type: string;
  price: number;
  image: string;
  guests: number;
  beds: string;
  size: number;
  available: number;
  status: RoomStatus;
  description: string;
}

export const rooms: Room[] = [
  {
    id: 1,
    name: "Serene King",
    type: "Deluxe Room",
    price: 8900,
    image: "/images/room1.jpg",
    guests: 2,
    beds: "1 King Bed",
    size: 48,
    available: 6,
    status: "AVAILABLE",
    description: "A quiet retreat shaped by natural textures and warm light.",
  },
  {
    id: 2,
    name: "Aurelis Suite",
    type: "Signature Suite",
    price: 12500,
    image: "/images/room2.jpg",
    guests: 2,
    beds: "1 King Bed",
    size: 62,
    available: 2,
    status: "LIMITED",
    description: "Generous living spaces designed for elevated comfort.",
  },
  {
    id: 3,
    name: "Horizon Residence",
    type: "Premium Residence",
    price: 16800,
    image: "/images/room3.jpg",
    guests: 4,
    beds: "2 King Beds",
    size: 85,
    available: 4,
    status: "AVAILABLE",
    description: "An expansive residence created for longer, slower stays.",
  },
  {
    id: 4,
    name: "Garden Retreat",
    type: "Garden Room",
    price: 7200,
    image: "/images/room4.jpg",
    guests: 2,
    beds: "1 Queen Bed",
    size: 42,
    available: 0,
    status: "RESERVED",
    description: "A private garden-facing room with a calm, intimate atmosphere.",
  },
];