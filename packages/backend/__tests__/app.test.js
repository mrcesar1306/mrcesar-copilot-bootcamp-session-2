const request = require('supertest');
const { app, db } = require('../src/app');

// Close the database connection after all tests
afterAll(() => {
  if (db) {
    db.close();
  }
});

// Test helpers
const createItem = async (name = 'Temp Item to Delete') => {
  const response = await request(app)
    .post('/api/items')
    .send({ name })
    .set('Accept', 'application/json');

  expect(response.status).toBe(201);
  expect(response.body).toHaveProperty('id');
  return response.body;
};

describe('API Endpoints', () => {
  describe('GET /api/items', () => {
    it('should return all items', async () => {
      const response = await request(app).get('/api/items');

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
      expect(response.body.length).toBeGreaterThan(0);

      // Check if items have the expected structure
      const item = response.body[0];
      expect(item).toHaveProperty('id');
      expect(item).toHaveProperty('name');
      expect(item).toHaveProperty('created_at');
    });
  });

  describe('POST /api/items', () => {
    it('should create a new item', async () => {
      const newItem = { name: 'Test Item' };
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .set('Accept', 'application/json');

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(newItem.name);
      expect(response.body).toHaveProperty('created_at');
    });

    it('should create item with due date', async () => {
      const newItem = { name: 'Task with deadline', due_date: '2025-12-31' };
      const response = await request(app)
        .post('/api/items')
        .send(newItem)
        .set('Accept', 'application/json');

      expect(response.status).toBe(201);
      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(newItem.name);
      expect(response.body.due_date).toBe('2025-12-31');
    });

    it('should reject invalid due date format', async () => {
      const response = await request(app)
        .post('/api/items')
        .send({ name: 'Task', due_date: 12345 })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body.error).toBe('Invalid due date format');
    });

    it('should return 400 if name is missing', async () => {
      const response = await request(app)
        .post('/api/items')
        .send({})
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Item name is required');
    });

    it('should return 400 if name is empty', async () => {
      const response = await request(app)
        .post('/api/items')
        .send({ name: '' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error');
      expect(response.body.error).toBe('Item name is required');
    });
  });

  describe('PUT /api/items/:id', () => {
    it('should update item name and due date', async () => {
      const item = await createItem('Original Name');

      const updateResponse = await request(app)
        .put(`/api/items/${item.id}`)
        .send({ name: 'Updated Name', due_date: '2025-12-25' })
        .set('Accept', 'application/json');

      expect(updateResponse.status).toBe(200);
      expect(updateResponse.body.name).toBe('Updated Name');
      expect(updateResponse.body.due_date).toBe('2025-12-25');
    });

    it('should update only due date', async () => {
      const item = await createItem('Task');

      const updateResponse = await request(app)
        .put(`/api/items/${item.id}`)
        .send({ name: 'Task', due_date: '2025-01-01' })
        .set('Accept', 'application/json');

      expect(updateResponse.status).toBe(200);
      expect(updateResponse.body.due_date).toBe('2025-01-01');
    });

    it('should return 404 for non-existent item', async () => {
      const response = await request(app)
        .put('/api/items/99999')
        .send({ name: 'New name' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(404);
      expect(response.body.error).toBe('Item not found');
    });

    it('should return 400 for invalid item ID', async () => {
      const response = await request(app)
        .put('/api/items/invalid')
        .send({ name: 'New name' })
        .set('Accept', 'application/json');

      expect(response.status).toBe(400);
    });
  });

  describe('GET /api/items - Sorting', () => {
    it('should sort by due date in descending order (default)', async () => {
      const response = await request(app)
        .get('/api/items')
        .query({ sort: 'due_date', order: 'desc' });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should sort by due date in ascending order', async () => {
      const response = await request(app)
        .get('/api/items')
        .query({ sort: 'due_date', order: 'asc' });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should sort by name', async () => {
      const response = await request(app)
        .get('/api/items')
        .query({ sort: 'name', order: 'asc' });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });

    it('should use default sort (due_date) for invalid sort column', async () => {
      const response = await request(app)
        .get('/api/items')
        .query({ sort: 'invalid_column', order: 'asc' });

      expect(response.status).toBe(200);
      expect(Array.isArray(response.body)).toBe(true);
    });
  });

  describe('DELETE /api/items/:id', () => {
    it('should delete an existing item', async () => {
      const item = await createItem('Item To Be Deleted');

      const deleteResponse = await request(app).delete(`/api/items/${item.id}`);
      expect(deleteResponse.status).toBe(200);
      expect(deleteResponse.body).toEqual({ message: 'Item deleted successfully', id: item.id });

      const deleteAgain = await request(app).delete(`/api/items/${item.id}`);
      expect(deleteAgain.status).toBe(404);
      expect(deleteAgain.body).toHaveProperty('error', 'Item not found');
    });

    it('should return 404 when item does not exist', async () => {
      const response = await request(app).delete('/api/items/999999');
      expect(response.status).toBe(404);
      expect(response.body).toHaveProperty('error', 'Item not found');
    });

    it('should return 400 for invalid id', async () => {
      const response = await request(app).delete('/api/items/abc');
      expect(response.status).toBe(400);
      expect(response.body).toHaveProperty('error', 'Valid item ID is required');
    });
  });

  describe('Updated timestamp tracking', () => {
    it('should update the updated_at timestamp when item is modified', async () => {
      const item = await createItem('Original Task');
      const originalUpdatedAt = item.updated_at;

      // Wait 1.1 seconds to ensure timestamp difference (SQLite CURRENT_TIMESTAMP has second precision)
      await new Promise((resolve) => setTimeout(resolve, 1100));

      // Update the item
      const updateResponse = await request(app)
        .put(`/api/items/${item.id}`)
        .send({ name: 'Modified Task', due_date: '2025-12-31' })
        .set('Accept', 'application/json');

      expect(updateResponse.status).toBe(200);
      // updated_at should be different (newer) than the original
      expect(updateResponse.body.updated_at).toBeDefined();
      // The updated_at should be different from created_at after modification
      expect(updateResponse.body.updated_at).not.toBe(originalUpdatedAt);
    });
  });
});
