import request from 'supertest';
import app from './server.js';

// Helpers for structure checks
function expectOwnerShape(owner) {
  expect(owner).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      name: expect.any(String),
      avatarUrl: expect.any(String),
      joinedAt: expect.any(String),
      reviews: expect.any(Array)
    })
  );
}

function expectListingShape(listing) {
  expect(listing).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      title: expect.any(String),
      city: expect.any(String),
      price_per_night: expect.any(Number),
      rating: expect.any(Number),
      guests: expect.any(Number),
      imageUrl: expect.any(String),
      ownerId: expect.any(Number)
    })
  );
}

function expectCityListItemShape(city) {
  expect(city).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      name: expect.any(String),
      country: expect.any(String),
      imageUrl: expect.any(String)
    })
  );
}

function expectCityDetailShape(city) {
  expect(city).toEqual(
    expect.objectContaining({
      id: expect.any(Number),
      name: expect.any(String),
      country: expect.any(String),
      imageUrl: expect.any(String),
      attractions: expect.any(Array)
    })
  );
}

describe('Health endpoint', () => {
  test('GET /health returns 200 and status ok', async () => {
    const res = await request(app).get('/health');
    expect(res.status).toBe(200);
    expect(res.body).toEqual({ status: 'ok' });
  });
});

describe('Owners endpoints', () => {
  test('GET /api/owners returns 200 and array of owners', async () => {
    const res = await request(app).get('/api/owners');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    res.body.forEach(expectOwnerShape);
  });

  test('GET /api/owners/:id returns 200 and owner shape for valid id', async () => {
    const res = await request(app).get('/api/owners/1');
    expect(res.status).toBe(200);
    expectOwnerShape(res.body);
  });

  test('GET /api/owners/:id returns 400 for invalid id', async () => {
    const res = await request(app).get('/api/owners/abc');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /api/owners/:id returns 404 for not found', async () => {
    const res = await request(app).get('/api/owners/9999');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});

describe('Entertainment endpoints', () => {
  test('GET /api/entertainment/cities returns 200 and array of city list items', async () => {
    const res = await request(app).get('/api/entertainment/cities');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    res.body.forEach(expectCityListItemShape);
  });

  test('GET /api/entertainment/cities/:id returns 200 and city detail for valid id', async () => {
    const res = await request(app).get('/api/entertainment/cities/1');
    expect(res.status).toBe(200);
    expectCityDetailShape(res.body);
  });

  test('GET /api/entertainment/cities/:id returns 400 for invalid id', async () => {
    const res = await request(app).get('/api/entertainment/cities/abc');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('GET /api/entertainment/cities/:id returns 404 for not found', async () => {
    const res = await request(app).get('/api/entertainment/cities/9999');
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });
});

describe('Favorites endpoints', () => {
  test('GET /api/favorites returns 200 and array', async () => {
    const res = await request(app).get('/api/favorites');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
  });

  test('POST /api/favorites with invalid body returns 400', async () => {
    const res = await request(app).post('/api/favorites').send({});
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('POST /api/favorites with not existing listing returns 404', async () => {
    const res = await request(app).post('/api/favorites').send({ id: 99999 });
    expect(res.status).toBe(404);
    expect(res.body).toHaveProperty('error');
  });

  test('POST /api/favorites with valid listing returns 201 and structure', async () => {
    const res = await request(app).post('/api/favorites').send({ id: 1 });
    expect(res.status).toBe(201);
    expect(res.body).toEqual(
      expect.objectContaining({ success: true, favorites: expect.any(Array) })
    );
  });

  test('DELETE /api/favorites/:id with invalid id returns 400', async () => {
    const res = await request(app).delete('/api/favorites/abc');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
  });

  test('DELETE /api/favorites/:id with valid id returns 200 and structure', async () => {
    // ensure exists (id:1 added earlier)
    await request(app).post('/api/favorites').send({ id: 1 });
    const res = await request(app).delete('/api/favorites/1');
    expect(res.status).toBe(200);
    expect(res.body).toEqual(
      expect.objectContaining({ success: true, favorites: expect.any(Array) })
    );
  });
});

describe('Listings endpoint', () => {
  test('GET /api/listings returns 200 and array of listings', async () => {
    const res = await request(app).get('/api/listings');
    expect(res.status).toBe(200);
    expect(Array.isArray(res.body)).toBe(true);
    res.body.forEach(expectListingShape);
  });
});
