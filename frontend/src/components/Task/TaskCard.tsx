import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  Chip,
  Box,
  IconButton,
  Menu,
  MenuItem,
} from '@mui/material';
import { MoreVert as MoreVertIcon, Delete as DeleteIcon, Edit as EditIcon } from '@mui/icons-material';
import { Task, Priority, TaskStatus } from '../../types/task';
import { format } from 'date-fns';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (id: number) => void;
  onStatusChange?: (id: number, status: TaskStatus) => void;
}

const priorityColors: Record<Priority, 'default' | 'primary' | 'warning' | 'error'> = {
  [Priority.LOW]: 'default',
  [Priority.MEDIUM]: 'primary',
  [Priority.HIGH]: 'warning',
  [Priority.URGENT]: 'error',
};

const statusColors: Record<TaskStatus, 'default' | 'primary' | 'success' | 'error'> = {
  [TaskStatus.TODO]: 'default',
  [TaskStatus.IN_PROGRESS]: 'primary',
  [TaskStatus.COMPLETED]: 'success',
  [TaskStatus.CANCELLED]: 'error',
};

export const TaskCard: React.FC<TaskCardProps> = ({ task, onEdit, onDelete, onStatusChange }) => {
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);

  const handleMenuOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
  };

  const handleEdit = () => {
    onEdit(task);
    handleMenuClose();
  };

  const handleDelete = () => {
    onDelete(task.id);
    handleMenuClose();
  };

  return (
    <Card sx={{ mb: 2, cursor: 'pointer' }}>
      <CardContent>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
          <Box sx={{ flexGrow: 1 }}>
            <Typography variant="h6" component="h2" gutterBottom>
              {task.title}
            </Typography>
            {task.description && (
              <Typography variant="body2" color="text.secondary" paragraph>
                {task.description}
              </Typography>
            )}
            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap', mt: 2 }}>
              <Chip
                label={task.status.replace('_', ' ')}
                color={statusColors[task.status]}
                size="small"
              />
              <Chip
                label={task.priority}
                color={priorityColors[task.priority]}
                size="small"
              />
              {task.dueDate && (
                <Chip
                  label={`Due: ${format(new Date(task.dueDate), 'MMM dd, yyyy')}`}
                  size="small"
                  variant="outlined"
                />
              )}
            </Box>
            {task.assignee && (
              <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                Assigned to: {task.assignee.name}
              </Typography>
            )}
          </Box>
          <IconButton size="small" onClick={handleMenuOpen}>
            <MoreVertIcon />
          </IconButton>
        </Box>
        <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleMenuClose}>
          <MenuItem onClick={handleEdit}>
            <EditIcon fontSize="small" sx={{ mr: 1 }} />
            Edit
          </MenuItem>
          {onStatusChange && task.status !== TaskStatus.COMPLETED && (
            <MenuItem onClick={() => {
              onStatusChange(task.id, TaskStatus.COMPLETED);
              handleMenuClose();
            }}>
              Mark as Completed
            </MenuItem>
          )}
          <MenuItem onClick={handleDelete}>
            <DeleteIcon fontSize="small" sx={{ mr: 1 }} />
            Delete
          </MenuItem>
        </Menu>
      </CardContent>
    </Card>
  );
};

