import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Box,
  Alert,
} from '@mui/material';

const TaskForm = ({ open, task, onSave, onCancel }) => {
  const [formData, setFormData] = useState({ name: '', due_date: '' });
  const [error, setError] = useState('');

  useEffect(() => {
    if (task) {
      setFormData({
        name: task.name || '',
        due_date: task.due_date || '',
      });
    } else {
      setFormData({ name: '', due_date: '' });
    }
    setError('');
  }, [task, open]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      setError('Task name is required');
      return;
    }

    onSave(formData);
  };

  return (
    <Dialog open={open} onClose={onCancel} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ color: '#5B21B6', fontWeight: 600 }}>
        {task ? 'Edit Task' : 'Add New Task'}
      </DialogTitle>
      <DialogContent sx={{ pt: 2 }}>
        {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}
        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
          <TextField
            fullWidth
            label="Task Name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Enter task name"
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                  borderColor: '#7C3AED',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#7C3AED',
                },
              },
              '& .MuiInputBase-input::placeholder': {
                opacity: 0.7,
              },
            }}
          />
          <TextField
            fullWidth
            label="Due Date"
            name="due_date"
            type="date"
            value={formData.due_date}
            onChange={handleChange}
            InputLabelProps={{ shrink: true }}
            variant="outlined"
            sx={{
              '& .MuiOutlinedInput-root': {
                '&:hover fieldset': {
                  borderColor: '#7C3AED',
                },
                '&.Mui-focused fieldset': {
                  borderColor: '#7C3AED',
                },
              },
            }}
          />
        </Box>
      </DialogContent>
      <DialogActions sx={{ p: 2 }}>
        <Button onClick={onCancel} sx={{ color: '#6B7280' }}>
          Cancel
        </Button>
        <Button
          onClick={handleSubmit}
          variant="contained"
          sx={{
            backgroundColor: '#7C3AED',
            '&:hover': {
              backgroundColor: '#5B21B6',
            },
          }}
        >
          {task ? 'Update' : 'Add'}
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default TaskForm;
