import React from 'react';
import {
  Card,
  CardContent,
  CardActions,
  Button,
  Typography,
  Box,
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';

const TaskCard = ({ task, onDelete, onEdit }) => {
  const formatDate = (dateString) => {
    if (!dateString) return 'No due date';
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
      });
    } catch (error) {
      return dateString;
    }
  };

  const isOverdue = (dateString) => {
    if (!dateString) return false;
    try {
      const dueDate = new Date(dateString);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      dueDate.setHours(0, 0, 0, 0);
      return dueDate < today;
    } catch (error) {
      return false;
    }
  };

  const overdue = isOverdue(task.due_date);

  return (
    <Card
      sx={{
        mb: 2,
        backgroundColor: '#fff',
        borderLeft: overdue ? '4px solid #EF4444' : '4px solid #7C3AED',
        '&:hover': {
          boxShadow: '0 8px 16px rgba(124, 58, 237, 0.2)',
          transition: 'all 0.3s ease',
        },
      }}
    >
      <CardContent>
        <Typography
          variant="h6"
          sx={{
            color: '#1F2937',
            fontWeight: 600,
            mb: 1,
          }}
        >
          {task.name}
        </Typography>
        <Box
          sx={{
            display: 'flex',
            gap: 1,
            alignItems: 'center',
            mt: 1,
          }}
        >
          <Typography
            variant="body2"
            sx={{
              color: overdue ? '#DC2626' : '#6B7280',
              fontWeight: overdue ? 600 : 400,
            }}
          >
            Due: {formatDate(task.due_date)}
          </Typography>
        </Box>
      </CardContent>
      <CardActions sx={{ justifyContent: 'flex-end', pt: 0 }}>
        <Button
          size="small"
          startIcon={<EditIcon />}
          onClick={() => onEdit(task)}
          sx={{
            color: '#7C3AED',
            '&:hover': {
              backgroundColor: '#EDE9FE',
            },
          }}
        >
          Edit
        </Button>
        <Button
          size="small"
          startIcon={<DeleteIcon />}
          onClick={() => onDelete(task.id)}
          sx={{
            color: '#DC2626',
            '&:hover': {
              backgroundColor: '#FEE2E2',
            },
          }}
        >
          Delete
        </Button>
      </CardActions>
    </Card>
  );
};

export default TaskCard;
