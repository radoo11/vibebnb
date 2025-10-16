import { Apartment } from '../types.ts';

export const apartmentsData: Apartment[] = [
    {
        id: 1,
        title: "Nowoczesne studio z widokiem na Wisłę",
        city: "Warszawa",
        guests: 2,
        bedrooms: 1,
        bathrooms: 1,
        price: 280,
        rating: 4.98,
        image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Eleganckie studio w sercu Warszawy z zapierającym dech w piersiach widokiem na Wisłę. Idealne dla pary lub podróżujących w interesach. W pełni wyposażony aneks kuchenny i nowoczesna łazienka.",
        ownerId: 1
    },
    {
        id: 2,
        title: "Apartament w sercu Starego Miasta",
        city: "Kraków",
        guests: 4,
        bedrooms: 2,
        bathrooms: 1,
        price: 450,
        rating: 4.91,
        image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Poczuj magię Krakowa, mieszkając w tym stylowym apartamencie tuż przy Rynku Głównym. Dwie oddzielne sypialnie zapewniają komfortowy pobyt dla rodziny lub grupy przyjaciół.",
        ownerId: 2
    },
    {
        id: 3,
        title: "Loft z tarasem i widokiem na Motławę",
        city: "Gdańsk",
        guests: 3,
        bedrooms: 1,
        bathrooms: 1,
        price: 380,
        rating: 4.88,
        image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Unikalny loft w industrialnym stylu z prywatnym tarasem, z którego roztacza się widok na rzekę Motławę i gdańskie spichlerze. Idealne miejsce na romantyczny wypad.",
        ownerId: 3
    },
    {
        id: 4,
        title: "Willa z basenem na obrzeżach miasta",
        city: "Poznań",
        guests: 8,
        bedrooms: 4,
        bathrooms: 3,
        price: 950,
        rating: 5.0,
        image: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Luksusowa willa z prywatnym basenem i dużym ogrodem. Idealna na wakacje z rodziną lub większą grupą. Przestronny salon, w pełni wyposażona kuchnia i cztery komfortowe sypialnie.",
        ownerId: 4
    },
    {
        id: 5,
        title: "Mieszkanie z duszą na Kazimierzu",
        city: "Kraków",
        guests: 2,
        bedrooms: 1,
        bathrooms: 1,
        price: 320,
        rating: 4.85,
        image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1980&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Urokliwe mieszkanie w sercu krakowskiego Kazimierza, pełne artystycznych akcentów i unikalnego klimatu. Idealne dla pary pragnącej poczuć atmosferę tej wyjątkowej dzielnicy.",
        ownerId: 1
    },
    {
        id: 6,
        title: "Penthouse z panoramicznym widokiem",
        city: "Warszawa",
        guests: 6,
        bedrooms: 3,
        bathrooms: 2,
        price: 1200,
        rating: 4.95,
        image: "https://images.unsplash.com/photo-1598308422744-e1b3b136fed6?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Ekskluzywny penthouse na ostatnim piętrze nowoczesnego budynku. Ogromne okna i taras oferują panoramiczny widok na centrum Warszawy. Trzy sypialnie i najwyższy standard wykończenia.",
        ownerId: 2
    },
    {
        id: 7,
        title: "Uroczy domek blisko plaży",
        city: "Sopot",
        guests: 5,
        bedrooms: 2,
        bathrooms: 2,
        price: 600,
        rating: 4.92,
        image: "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Komfortowy domek z małym ogródkiem, położony zaledwie kilka minut spacerem od sopockiej plaży. Dwie sypialnie, salon z kominkiem i w pełni wyposażona kuchnia.",
        ownerId: 3
    },
    {
        id: 8,
        title: "Klimatyczne poddasze w kamienicy",
        city: "Wrocław",
        guests: 3,
        bedrooms: 1,
        bathrooms: 1,
        price: 310,
        rating: 4.79,
        image: "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
        description: "Przytulne mieszkanie na poddaszu zabytkowej kamienicy, z widocznymi belkami stropowymi i niepowtarzalnym klimatem. Położone w cichej uliczce blisko wrocławskiego rynku.",
        ownerId: 4
    }
];
