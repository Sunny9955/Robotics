package com.example.RoboticsBackend.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.RoboticsBackend.Module.Users;
import com.example.RoboticsBackend.Service.ProfileService;

@RestController
public class ProfileController {
	 @Autowired
	    private ProfileService profileService;
	    @GetMapping("/getProfile")
	    public Users profile(@RequestParam String email)
	    {
	        return profileService.userprofile(email);
	    }
	

}
