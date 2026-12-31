package com.synent.taskmanager.repository;

import com.synent.taskmanager.entity.Task;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TaskRepository extends JpaRepository<Task, Long> {
    List<Task> findByTitleContainingIgnoreCase(String title);
    List<Task> findByStatusIgnoreCase(String status);
    List<Task> findByPriorityIgnoreCase(String priority);
}
