package com.example.RoboticsBackend.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.multipart.MultipartFile;

import com.example.RoboticsBackend.Module.Admin;
import com.example.RoboticsBackend.Module.Lecture;
import com.example.RoboticsBackend.Repository.AdminRepository;
import com.example.RoboticsBackend.Repository.LectureRepository;

@Service
public class LectureService {
	
	@Autowired
	LectureRepository lectureRepositorry;
	
	@Autowired
	AdminRepository adminRepositroy;

	public String addlecture( String email, String title, String description,  String category,  String duration , String thumbnail_Image, String video,  String tag )
	{
		Admin a=adminRepositroy.findByEmail(email);
		Lecture l=Lecture.builder()
				.title(title)
				.description(description)
				.category(category)
				.duration(duration)
				.thumbnail_Image(thumbnail_Image)
				.video(video)
				.tag(tag)
				.admin(a)
				.build();
		lectureRepositorry.save(l);
		return "Seccessful";
	}
	
	public List<Lecture> getlecture()
	{
	   return 	lectureRepositorry.findAll();
	}
}
