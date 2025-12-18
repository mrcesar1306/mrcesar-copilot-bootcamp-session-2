import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import TaskForm from '../TaskForm';

describe('TaskForm Component', () => {
  const mockOnSave = jest.fn();
  const mockOnCancel = jest.fn();

  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('should render form for adding new task', () => {
    render(
      <TaskForm
        open={true}
        task={null}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByText('Add New Task')).toBeInTheDocument();
  });

  it('should render form for editing task', () => {
    const task = { id: 1, name: 'Existing Task', due_date: '2025-12-31' };

    render(
      <TaskForm
        open={true}
        task={task}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );

    expect(screen.getByText('Edit Task')).toBeInTheDocument();
  });

  it('should populate form fields when editing', () => {
    const task = { id: 1, name: 'Existing Task', due_date: '2025-12-31' };

    render(
      <TaskForm
        open={true}
        task={task}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );

    const nameInput = screen.getByDisplayValue('Existing Task');
    expect(nameInput).toBeInTheDocument();
  });

  it('should show error when task name is empty', async () => {
    render(
      <TaskForm
        open={true}
        task={null}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );

    const buttons = screen.getAllByRole('button');
    const saveButton = buttons.find(
      (btn) => btn.textContent.includes('Add') || btn.textContent.includes('Update')
    );
    fireEvent.click(saveButton);

    await waitFor(() => {
      expect(screen.getByText('Task name is required')).toBeInTheDocument();
    });

    expect(mockOnSave).not.toHaveBeenCalled();
  });

  it('should call onCancel when cancel button is clicked', () => {
    render(
      <TaskForm
        open={true}
        task={null}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );

    const buttons = screen.getAllByRole('button');
    const cancelButton = buttons.find((btn) => btn.textContent.includes('Cancel'));
    fireEvent.click(cancelButton);

    expect(mockOnCancel).toHaveBeenCalled();
  });

  it('should not render when dialog is closed', () => {
    const { container } = render(
      <TaskForm
        open={false}
        task={null}
        onSave={mockOnSave}
        onCancel={mockOnCancel}
      />
    );

    const dialog = container.querySelector('[role="dialog"]');
    expect(dialog).not.toBeInTheDocument();
  });
});
