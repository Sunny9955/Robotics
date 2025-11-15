package com.example.RoboticsBackend.Controller;

import java.util.List;

import org.apache.http.HttpStatus;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.RoboticsBackend.Module.Tasks;
import com.example.RoboticsBackend.Service.addtaskSerive;

@RestController
public class AddtaskController {
	
	 
    @Autowired
    private addtaskSerive taskservice;
    @PostMapping("/api/tasks/add")
    public String add(@RequestParam String email,@RequestParam String title,String description,String difficulty,String category,String duration,String points,String instructions,String requirements)
    {
        return taskservice.addtask( email,  title, description, difficulty, category, duration, points, instructions, requirements);
    }
    @GetMapping("/api/tasks/gettask")
    public ResponseEntity<List<Tasks>> getTasks() {
        try {
            List<Tasks> tasks = taskservice.getAllTask();
            return ResponseEntity.ok(tasks);
        } catch (Exception e) {
        	return ResponseEntity.status(HttpStatus.SC_INTERNAL_SERVER_ERROR).build();
        }
    }

}
