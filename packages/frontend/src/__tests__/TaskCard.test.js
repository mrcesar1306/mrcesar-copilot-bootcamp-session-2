import React from 'react';
import { render, screen, fireEvent } from '@testing-library/react';
import TaskCard from '../TaskCard';

describe('TaskCard Component', () => {
  const mockTask = {
    id: 1,
    name: 'Buy groceries',
    due_date: '2025-12-31',
    created_at: '2025-01-01T00:00:00Z',
  };

  const mockOnDelete = jest.fn();
  const mockOnEdit = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render task card with name', () => {
    render(
      <TaskCard task={mockTask} onDelete={mockOnDelete} onEdit={mockOnEdit} />
    );

    expect(screen.getByText('Buy groceries')).toBeInTheDocument();
  });

  it('should render formatted due date', () => {
    render(
      <TaskCard task={mockTask} onDelete={mockOnDelete} onEdit={mockOnEdit} />
    );

    // Date should be formatted in the due date section
    expect(screen.getByText(/Due:/)).toBeInTheDocument();
  });

  it('should render task without due date', () => {
    const taskWithoutDueDate = { ...mockTask, due_date: null };
    render(
      <TaskCard
        task={taskWithoutDueDate}
        onDelete={mockOnDelete}
        onEdit={mockOnEdit}
      />
    );

    expect(screen.getByText(/No due date/)).toBeInTheDocument();
  });

  it('should call onEdit when edit button is clicked', () => {
    render(
      <TaskCard task={mockTask} onDelete={mockOnDelete} onEdit={mockOnEdit} />
    );

    const buttons = screen.getAllByRole('button');
    const editButton = buttons.find((btn) => btn.textContent.includes('Edit'));
    fireEvent.click(editButton);

    expect(mockOnEdit).toHaveBeenCalledWith(mockTask);
  });

  it('should call onDelete when delete button is clicked', () => {
    render(
      <TaskCard task={mockTask} onDelete={mockOnDelete} onEdit={mockOnEdit} />
    );

    const buttons = screen.getAllByRole('button');
    const deleteButton = buttons.find((btn) => btn.textContent.includes('Delete'));
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith(mockTask.id);
  });

  it('should render both edit and delete buttons', () => {
    render(
      <TaskCard task={mockTask} onDelete={mockOnDelete} onEdit={mockOnEdit} />
    );

    const buttons = screen.getAllByRole('button');
    const hasEditButton = buttons.some((btn) =>
      btn.textContent.includes('Edit')
    );
    const hasDeleteButton = buttons.some((btn) =>
      btn.textContent.includes('Delete')
    );

    expect(hasEditButton).toBe(true);
    expect(hasDeleteButton).toBe(true);
  });
});
