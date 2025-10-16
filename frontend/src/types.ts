export interface Apartment {
    id: number;
    title: string;
    city: string;
    guests: number;
    bedrooms: number;
    bathrooms: number;
    price: number;
    rating: number;
    image: string;
    description: string;
    ownerId?: number;
}

export interface OwnerReview {
    author: string;
    rating: number;
    comment: string;
    date: string;
}

export interface Owner {
    id: number;
    name: string;
    avatarUrl: string;
    joinedAt: string;
    reviews: OwnerReview[];
}
