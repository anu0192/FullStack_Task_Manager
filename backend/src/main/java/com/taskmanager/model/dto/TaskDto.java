package com.taskmanager.model.dto;

import com.taskmanager.model.enums.Priority;
import com.taskmanager.model.enums.TaskStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TaskDto {
    private Long id;
    private String title;
    private String description;
    private TaskStatus status;
    private Priority priority;
    private LocalDate dueDate;
    private UserDto createdBy;
    private UserDto assignee;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}

