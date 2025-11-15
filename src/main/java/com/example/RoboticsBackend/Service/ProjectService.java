package com.example.RoboticsBackend.Service;


import com.example.RoboticsBackend.Module.Project;
import com.example.RoboticsBackend.Module.Users;
import com.example.RoboticsBackend.Repository.ProjectRepository;
import com.example.RoboticsBackend.Repository.UserRepository;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class ProjectService {
    @Autowired
    private ProjectRepository projectRepository;
    @Autowired
    private UserRepository userRepository;
    public String add(String email,String Name,String description,String purpose,String Difficulty_Level,String Category,String tags,String duration,String imageurl)
    {
    	Users u=userRepository.findByEmail(email);
        Project project=Project.builder()
        		
                .Name(Name)
                .description(description)
                .purpose(purpose)
                .image(imageurl)
                .category(Category)
                .difficulty_level(Difficulty_Level)
                .duration(duration)
                .tags(tags)
                .user(u)
                .build();
        projectRepository.save(project);
        return "Successful";
    }
    
    public List<Project> getAllProject()
    {
    	return projectRepository.findAll();
    }

}
