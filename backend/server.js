import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Mock listings data aligned with frontend structure
const listings = [
  {
    id: 1,
    title: "Nowoczesne studio z widokiem na Wisłę",
    city: "Warszawa",
    price_per_night: 280,
    rating: 4.98,
    guests: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 2,
    title: "Apartament w sercu Starego Miasta",
    city: "Kraków",
    price_per_night: 450,
    rating: 4.91,
    guests: 4,
    imageUrl:
      "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 3,
    title: "Loft z tarasem i widokiem na Motławę",
    city: "Gdańsk",
    price_per_night: 380,
    rating: 4.88,
    guests: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 4,
    title: "Willa z basenem na obrzeżach miasta",
    city: "Poznań",
    price_per_night: 950,
    rating: 5.0,
    guests: 8,
    imageUrl:
      "https://images.unsplash.com/photo-1613490493576-7fde63acd811?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 5,
    title: "Mieszkanie z duszą na Kazimierzu",
    city: "Kraków",
    price_per_night: 320,
    rating: 4.85,
    guests: 2,
    imageUrl:
      "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1980&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 6,
    title: "Penthouse z panoramicznym widokiem",
    city: "Warszawa",
    price_per_night: 1200,
    rating: 4.95,
    guests: 6,
    imageUrl:
      "https://images.unsplash.com/photo-1598308422744-e1b3b136fed6?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 7,
    title: "Uroczy domek blisko plaży",
    city: "Sopot",
    price_per_night: 600,
    rating: 4.92,
    guests: 5,
    imageUrl:
      "https://images.unsplash.com/photo-1570129477492-45c003edd2be?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
  {
    id: 8,
    title: "Klimatyczne poddasze w kamienicy",
    city: "Wrocław",
    price_per_night: 310,
    rating: 4.79,
    guests: 3,
    imageUrl:
      "https://images.unsplash.com/photo-1567767292278-a4f21aa2d36e?q=80&w=2070&auto=format&fit=crop&ixlib-rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  },
];

// In-memory favorites store (list of listing IDs)
const favoriteIds = new Set();

// Mock owners data
const owners = [
  {
    id: 1,
    name: "Anna Kowalska",
    avatarUrl: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=120&auto=format&fit=crop",
    joinedAt: "2021-03-12",
    reviews: [
      { author: "Marcin", rating: 5.0, comment: "Bardzo pomocna i responsywna.", date: "2023-05-02" },
      { author: "Ewa", rating: 4.9, comment: "Apartament czysty i świetna lokalizacja.", date: "2024-07-18" }
    ]
  },
  {
    id: 2,
    name: "Piotr Nowak",
    avatarUrl: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=120&auto=format&fit=crop",
    joinedAt: "2020-08-25",
    reviews: [
      { author: "Kasia", rating: 4.8, comment: "Kontakt szybki, wszystko zgodnie z opisem.", date: "2022-09-10" },
      { author: "Łukasz", rating: 5.0, comment: "Polecam, bardzo profesjonalnie.", date: "2024-03-22" }
    ]
  },
  {
    id: 3,
    name: "Magda Zielińska",
    avatarUrl: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?q=80&w=120&auto=format&fit=crop",
    joinedAt: "2019-11-03",
    reviews: [
      { author: "Tomek", rating: 4.95, comment: "Świetny kontakt i elastyczność.", date: "2023-11-30" }
    ]
  },
  {
    id: 4,
    name: "Marek Wiśniewski",
    avatarUrl: "https://images.unsplash.com/photo-1547425260-76bcadfb4f2c?q=80&w=120&auto=format&fit=crop",
    joinedAt: "2022-01-15",
    reviews: [
      { author: "Ola", rating: 4.85, comment: "Mieszkanie zgodne ze zdjęciami, czysto i przytulnie.", date: "2024-01-09" }
    ]
  }
];

app.get("/health", (req, res) => {
  res.json({ status: "ok" });
});

// Owners endpoints
app.get("/api/owners", (req, res) => {
  res.json(owners);
});

app.get("/api/owners/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid 'id' param" });
  }
  const owner = owners.find((o) => o.id === id);
  if (!owner) return res.status(404).json({ error: "Owner not found" });
  res.json(owner);
});

// Return array of favorite listing IDs
app.get("/api/favorites", (req, res) => {
  res.json(Array.from(favoriteIds));
});

// Add a listing ID to favorites
app.post("/api/favorites", (req, res) => {
  const { id } = req.body || {};
  if (typeof id !== "number") {
    return res.status(400).json({ error: "Invalid or missing 'id' (number)" });
  }

  const exists = listings.some((l) => l.id === id);
  if (!exists) {
    return res.status(404).json({ error: "Listing not found" });
  }

  favoriteIds.add(id);
  res.status(201).json({ success: true, favorites: Array.from(favoriteIds) });
});

// Remove a listing ID from favorites
app.delete("/api/favorites/:id", (req, res) => {
  const id = Number(req.params.id);
  if (Number.isNaN(id)) {
    return res.status(400).json({ error: "Invalid 'id' param" });
  }
  favoriteIds.delete(id);
  res.json({ success: true, favorites: Array.from(favoriteIds) });
});

app.get("/api/listings", (req, res) => {
  // attach ownerId deterministically if not present
  const withOwner = listings.map((l) => ({
    ...l,
    ownerId: typeof l.ownerId === "number" ? l.ownerId : ((l.id - 1) % (Array.isArray(owners) ? owners.length : 1)) + 1
  }));
  res.json(withOwner);
});

app.listen(PORT, () => {
  console.log(`Backend server listening on http://localhost:${PORT}`);
});
