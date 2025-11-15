package com.example.RoboticsBackend.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.RoboticsBackend.Service.SignUpService;



@RestController
public class AdminSignupController {
	
	@Autowired
    private SignUpService  adminService;
    @PostMapping("/RoboticsDoubt/admin/sighup")
    public String signup(@RequestParam String email, @RequestParam String firstName, @RequestParam String lastName,@RequestParam String confirmPassword,@RequestParam String password,@RequestParam String profession)
    {
        try {
            if(!confirmPassword.equals(password)) {
            return "enter same password";
            }
            return adminService.adminsignup(email, firstName,lastName,confirmPassword, password,profession);
        }
        catch (Exception e)
        {
            return "signup not successful";
        }
    }

}
