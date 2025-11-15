package com.example.RoboticsBackend.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.RoboticsBackend.Module.Users;
import com.example.RoboticsBackend.Repository.UserRepository;

@Service
public class ProfileService {
	@Autowired
	UserRepository userRepository;

	
	public Users userprofile(String email)
	{
		Users user=userRepository.findByEmail(email);
		return user;
	}
}
