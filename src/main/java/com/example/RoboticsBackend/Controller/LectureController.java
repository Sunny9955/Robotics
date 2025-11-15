package com.example.RoboticsBackend.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.RoboticsBackend.Module.Lecture;
import com.example.RoboticsBackend.Service.CloudinaryService;
import com.example.RoboticsBackend.Service.LectureService;

@RestController
public class LectureController {

	@Autowired
	LectureService lectureSerivce;
	
	@Autowired
	CloudinaryService cloudinaryService;

	@PostMapping("/api/lecture/add")
	public String addlecture(@RequestParam String email,@RequestParam String title,@RequestParam String description, @RequestParam String category, @RequestParam String duration ,@RequestParam MultipartFile Thumbnail_Image,@RequestParam String video, @RequestParam String tag )
	{
		String thumbnail_Image=cloudinaryService.upload(Thumbnail_Image);
		
		return lectureSerivce.addlecture( email, title,  description,   category,   duration ,  thumbnail_Image,  video,   tag );
		
	}
	
	@GetMapping("/api/lecture/get")
	public List<Lecture> get()
	{
		return lectureSerivce.getlecture();
	}
}
