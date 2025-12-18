import React, { useState, useEffect } from 'react';
import {
  Container,
  Box,
  Button,
  Typography,
  CircularProgress,
  Alert,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  Paper,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import './App.css';
import TaskCard from './TaskCard';
import TaskForm from './TaskForm';

function App() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formOpen, setFormOpen] = useState(false);
  const [editingTask, setEditingTask] = useState(null);
  const [sortBy, setSortBy] = useState('due_date');
  const [sortOrder, setSortOrder] = useState('desc');

  useEffect(() => {
    fetchTasks();
  }, [sortBy, sortOrder]);

  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await fetch(
        `/api/items?sort=${sortBy}&order=${sortOrder}`
      );
      if (!response.ok) {
        throw new Error('Network response was not ok');
      }
      const result = await response.json();
      setTasks(result);
      setError(null);
    } catch (err) {
      setError('Failed to fetch tasks: ' + err.message);
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddClick = () => {
    setEditingTask(null);
    setFormOpen(true);
  };

  const handleEditClick = (task) => {
    setEditingTask(task);
    setFormOpen(true);
  };

  const handleFormSave = async (formData) => {
    try {
      if (editingTask) {
        // Update existing task
        const response = await fetch(`/api/items/${editingTask.id}`, {
          method: 'PUT',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error('Failed to update task');
        }

        const updatedTask = await response.json();
        setTasks(
          tasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
        );
      } else {
        // Create new task
        const response = await fetch('/api/items', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(formData),
        });

        if (!response.ok) {
          throw new Error('Failed to add task');
        }

        const newTask = await response.json();
        setTasks([...tasks, newTask]);
      }

      setFormOpen(false);
      setEditingTask(null);
      setError(null);
    } catch (err) {
      setError('Error saving task: ' + err.message);
      console.error('Error saving task:', err);
    }
  };

  const handleDelete = async (taskId) => {
    try {
      const response = await fetch(`/api/items/${taskId}`, {
        method: 'DELETE',
      });

      if (!response.ok) {
        throw new Error('Failed to delete task');
      }

      setTasks(tasks.filter((task) => task.id !== taskId));
      setError(null);
    } catch (err) {
      setError('Error deleting task: ' + err.message);
      console.error('Error deleting task:', err);
    }
  };

  return (
    <Box sx={{ backgroundColor: '#F9FAFB', minHeight: '100vh', py: 4 }}>
      <Container maxWidth="md">
        {/* Header */}
        <Box sx={{ mb: 4 }}>
          <Typography
            variant="h3"
            sx={{
              fontWeight: 700,
              color: '#5B21B6',
              mb: 1,
            }}
          >
            Task Manager
          </Typography>
          <Typography
            variant="body1"
            sx={{
              color: '#6B7280',
            }}
          >
            Organize and track your tasks with due dates and sorting
          </Typography>
        </Box>

        {/* Errors */}
        {error && (
          <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError(null)}>
            {error}
          </Alert>
        )}

        {/* Add Task Button */}
        <Box sx={{ mb: 3 }}>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleAddClick}
            sx={{
              backgroundColor: '#7C3AED',
              '&:hover': {
                backgroundColor: '#5B21B6',
              },
              fontWeight: 600,
              textTransform: 'none',
              fontSize: '1rem',
              py: 1.5,
              px: 3,
            }}
          >
            Add New Task
          </Button>
        </Box>

        {/* Sorting Controls */}
        <Paper
          sx={{
            p: 2,
            mb: 3,
            backgroundColor: '#fff',
            display: 'flex',
            gap: 2,
            alignItems: 'center',
          }}
        >
          <FormControl sx={{ minWidth: 200 }}>
            <InputLabel
              sx={{
                '&.Mui-focused': {
                  color: '#7C3AED',
                },
              }}
            >
              Sort By
            </InputLabel>
            <Select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              label="Sort By"
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#DDD6FE',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#7C3AED',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#7C3AED',
                },
              }}
            >
              <MenuItem value="due_date">Due Date</MenuItem>
              <MenuItem value="name">Name</MenuItem>
              <MenuItem value="created_at">Created Date</MenuItem>
            </Select>
          </FormControl>

          <FormControl sx={{ minWidth: 150 }}>
            <InputLabel
              sx={{
                '&.Mui-focused': {
                  color: '#7C3AED',
                },
              }}
            >
              Order
            </InputLabel>
            <Select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              label="Order"
              sx={{
                '& .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#DDD6FE',
                },
                '&:hover .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#7C3AED',
                },
                '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
                  borderColor: '#7C3AED',
                },
              }}
            >
              <MenuItem value="asc">Ascending</MenuItem>
              <MenuItem value="desc">Descending</MenuItem>
            </Select>
          </FormControl>
        </Paper>

        {/* Tasks List */}
        {loading ? (
          <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
            <CircularProgress sx={{ color: '#7C3AED' }} />
          </Box>
        ) : (
          <Box>
            {tasks.length > 0 ? (
              tasks.map((task) => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onDelete={handleDelete}
                  onEdit={handleEditClick}
                />
              ))
            ) : (
              <Paper
                sx={{
                  p: 4,
                  textAlign: 'center',
                  backgroundColor: '#F3F4F6',
                  border: '2px dashed #DDD6FE',
                }}
              >
                <Typography sx={{ color: '#6B7280', fontSize: '1.1rem' }}>
                  No tasks yet. Create one to get started!
                </Typography>
              </Paper>
            )}
          </Box>
        )}

        {/* Task Form Dialog */}
        <TaskForm
          open={formOpen}
          task={editingTask}
          onSave={handleFormSave}
          onCancel={() => {
            setFormOpen(false);
            setEditingTask(null);
          }}
        />
      </Container>
    </Box>
  );
}

export default App;