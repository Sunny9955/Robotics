package com.example.RoboticsBackend.Controller;
import com.example.RoboticsBackend.Service.SignUpService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
public class SignUpController {
    @Autowired
    private SignUpService signUpService;
    @PostMapping("/RoboticsDoubt/User/sighup")
    public String signup(@RequestParam String email, @RequestParam String firstName, @RequestParam String lastName,@RequestParam String confirmPassword,@RequestParam String password,@RequestParam String profession)
    {
        try {
            if(!confirmPassword.equals(password)) {
            return "enter same password";
            }
            return signUpService.signup(email, firstName,lastName,confirmPassword, password,profession);
        }
        catch (Exception e)
        {
            return "signup not successful";
        }
    }
}
