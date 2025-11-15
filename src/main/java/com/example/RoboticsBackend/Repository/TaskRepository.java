package com.example.RoboticsBackend.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import com.example.RoboticsBackend.Module.Tasks;

@Repository
public interface TaskRepository extends JpaRepository<Tasks,Long> {
  
	
}
