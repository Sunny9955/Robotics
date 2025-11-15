package com.example.RoboticsBackend.Controller;

import com.example.RoboticsBackend.Module.Project;
import com.example.RoboticsBackend.Module.Tasks;
import com.example.RoboticsBackend.Service.ProjectService;

import java.util.List;

import org.apache.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
public class ProjectController {
    @Autowired
    private ProjectService projectService;
    @Autowired
    CloudinaryUploader cloudinaryUploader;
    @PostMapping("/api/projects/add")
    public String addProject(@RequestParam String email,@RequestParam String Name, @RequestParam String description, @RequestParam String purpose,@RequestParam String Difficulty_Level,@RequestParam String Category,@RequestParam String tags,@RequestParam String duration, @RequestParam MultipartFile file)
    {
        String imageurl=cloudinaryUploader.uploadImage(file);
        projectService.add(email,Name,description,purpose,Difficulty_Level,Category,tags,duration,imageurl);
        return "successful";
    }
    
    @GetMapping("/api/projects/getAllproject")
    public ResponseEntity<List<Project>> getAllProject() {
        try {
            List<Project> project = projectService.getAllProject();
            return ResponseEntity.ok(project);
        } catch (Exception e) {
        	return ResponseEntity.status(HttpStatus.SC_INTERNAL_SERVER_ERROR).build();
        }
    }
}

