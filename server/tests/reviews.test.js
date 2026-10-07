import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('GET /user', () => {
  it('returns user reviews', async () => {
    const response = await request(app)
      .get('/user');

    console.log(response.body);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('reviews');
    expect(response.body).toHaveProperty('totalPages');
    expect(response.body).toHaveProperty('currentPage');
    expect(response.body).toHaveProperty('totalReviews');
  });
});