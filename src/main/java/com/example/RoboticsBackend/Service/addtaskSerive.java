package com.example.RoboticsBackend.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;

import com.example.RoboticsBackend.Module.Admin;
import com.example.RoboticsBackend.Module.Tasks;
import com.example.RoboticsBackend.Repository.AdminRepository;
import com.example.RoboticsBackend.Repository.TaskRepository;


@Service
public class addtaskSerive {
	@Autowired
	private AdminRepository adminRepository;

	@Autowired
	private TaskRepository taskRepository;
	public String addtask(String email, String title,String description,String difficulty,String category,String duration,String points,String instructions,String requirements)
	{
		try {
			Admin admin=adminRepository.findByEmail(email);
			Tasks t=Tasks.builder()
					.title(title)
					.description(description)
					.category(category)
					.difficulty(difficulty)
					.duration(duration)
					.points(points)
					.instructions(instructions)
					.requirements(requirements)
					.admin(admin)
					.build();
			taskRepository.save(t);
			return "add tasks successfull";
		}
		catch(Exception e)
		{
			return "not successful";
		}
	}
	public List<Tasks>  getAllTask()
	{
		return taskRepository.findAll();
		
	}
}
