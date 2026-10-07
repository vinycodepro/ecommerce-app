import { describe, it, expect } from 'vitest';
import request from 'supertest';
import app from '../app.js';

describe('POST /api/cart/items', () => {
  it('should add an item to the cart', async () => {
    const response = await request(app)
      .post('/api/cart/items')
      .send({
        productId: '68c123456789abcdef123456',
        quantity: 2
      });

    console.log(response.body);

    expect(response.status).toBe(200);
    expect(response.body).toHaveProperty('items');
  });
});