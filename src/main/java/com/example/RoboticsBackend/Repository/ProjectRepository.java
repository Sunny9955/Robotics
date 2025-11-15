package com.example.RoboticsBackend.Repository;

import com.example.RoboticsBackend.Module.Project;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ProjectRepository extends JpaRepository<Project,Long> {
	
	
}
