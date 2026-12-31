package com.synent.taskmanager.service;

import com.synent.taskmanager.entity.Task;
import com.synent.taskmanager.repository.TaskRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.util.List;

@Service
@Transactional
public class TaskService {
    private final TaskRepository repository;
    public TaskService(TaskRepository repository) { this.repository = repository; }

    @Transactional(readOnly = true)
    public List<Task> getTasks(String search, String status, String priority) {
        List<Task> tasks = repository.findAll();
        return tasks.stream()
            .filter(t -> search == null || search.isBlank() || t.getTitle().toLowerCase().contains(search.toLowerCase()))
            .filter(t -> status == null || status.isBlank() || t.getStatus().equalsIgnoreCase(status))
            .filter(t -> priority == null || priority.isBlank() || t.getPriority().equalsIgnoreCase(priority))
            .toList();
    }
    @Transactional(readOnly = true)
    public Task getTask(Long id) { return repository.findById(id).orElseThrow(() -> new IllegalArgumentException("Task not found: " + id)); }
    public Task create(Task task) { task.setId(null); return repository.save(task); }
    public Task update(Long id, Task input) {
        Task task = getTask(id);
        task.setTitle(input.getTitle()); task.setDescription(input.getDescription());
        task.setDueDate(input.getDueDate()); task.setPriority(input.getPriority()); task.setStatus(input.getStatus());
        return repository.save(task);
    }
    public void delete(Long id) { if (!repository.existsById(id)) throw new IllegalArgumentException("Task not found: " + id); repository.deleteById(id); }
}
