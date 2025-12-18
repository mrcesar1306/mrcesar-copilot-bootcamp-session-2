import React, { act } from 'react';
import { render, screen, waitFor } from '@testing-library/react';
import { rest } from 'msw';
import { setupServer } from 'msw/node';
import App from '../App';

// Mock server to intercept API requests
const server = setupServer(
  // GET /api/items handler with sort support
  rest.get('/api/items', (req, res, ctx) => {
    return res(
      ctx.status(200),
      ctx.json([
        {
          id: 1,
          name: 'Task 1',
          due_date: '2025-12-31',
          created_at: '2025-01-01T00:00:00.000Z',
        },
        {
          id: 2,
          name: 'Task 2',
          due_date: '2025-06-15',
          created_at: '2025-01-02T00:00:00.000Z',
        },
      ])
    );
  }),

  // POST /api/items handler
  rest.post('/api/items', (req, res, ctx) => {
    const { name, due_date } = req.body;

    if (!name || name.trim() === '') {
      return res(ctx.status(400), ctx.json({ error: 'Item name is required' }));
    }

    return res(
      ctx.status(201),
      ctx.json({
        id: 3,
        name,
        due_date: due_date || null,
        created_at: new Date().toISOString(),
      })
    );
  })
);

// Setup and teardown for the mock server
beforeAll(() => server.listen());
afterEach(() => server.resetHandlers());
afterAll(() => server.close());

describe('App Component', () => {
  test('renders the header with correct title', async () => {
    await act(async () => {
      render(<App />);
    });
    expect(screen.getByText('Task Manager')).toBeInTheDocument();
  });

  test('loads and displays tasks with due dates', async () => {
    await act(async () => {
      render(<App />);
    });

    // Wait for tasks to load
    await waitFor(() => {
      expect(screen.getByText('Task 1')).toBeInTheDocument();
      expect(screen.getByText('Task 2')).toBeInTheDocument();
    });
  });

  test('displays Add New Task button', async () => {
    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      const button = screen.queryByRole('button', { name: /Add New Task/ });
      expect(button).toBeInTheDocument();
    });
  });

  test('renders sorting controls', async () => {
    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      // Check that sorting dropdowns are present
      expect(screen.getByDisplayValue('due_date')).toBeInTheDocument();
      expect(screen.getByDisplayValue('desc')).toBeInTheDocument();
    });
  });

  test('shows empty state when no tasks', async () => {
    server.use(
      rest.get('/api/items', (req, res, ctx) => {
        return res(ctx.status(200), ctx.json([]));
      })
    );

    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      expect(
        screen.getByText(/No tasks yet. Create one to get started!/)
      ).toBeInTheDocument();
    });
  });

  test('handles API error gracefully', async () => {
    server.use(
      rest.get('/api/items', (req, res, ctx) => {
        return res(ctx.status(500));
      })
    );

    await act(async () => {
      render(<App />);
    });

    await waitFor(() => {
      expect(screen.getByText(/Failed to fetch tasks/)).toBeInTheDocument();
    });
  });
});