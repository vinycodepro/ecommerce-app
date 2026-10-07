import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('GET /api/products', () => {
  it('should return all products', async () => {
    const response = await request(app)
      .get('/api/products');

    console.log(response.body);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('products');
    expect(response.body).toHaveProperty('totalProducts');
    expect(response.body).toHaveProperty('currentPage');
    expect(response.body).toHaveProperty('totalPages');
    expect(response.body).toHaveProperty('hasNextPage');
  });
});