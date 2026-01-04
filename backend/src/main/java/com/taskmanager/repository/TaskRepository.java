package com.taskmanager.repository;

import com.taskmanager.model.entity.Task;
import com.taskmanager.model.entity.User;
import com.taskmanager.model.enums.Priority;
import com.taskmanager.model.enums.TaskStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface TaskRepository extends JpaRepository<Task, Long> {
    Page<Task> findByCreatedBy(User createdBy, Pageable pageable);
    
    @Query("SELECT t FROM Task t WHERE t.createdBy = :user " +
           "AND (:status IS NULL OR t.status = :status) " +
           "AND (:priority IS NULL OR t.priority = :priority) " +
           "AND (:assigneeId IS NULL OR t.assignee.id = :assigneeId)")
    Page<Task> findByFilters(
        @Param("user") User user,
        @Param("status") TaskStatus status,
        @Param("priority") Priority priority,
        @Param("assigneeId") Long assigneeId,
        Pageable pageable
    );
}

