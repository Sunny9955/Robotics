package com.example.RoboticsBackend.Service;

import com.example.RoboticsBackend.Module.Admin;
import com.example.RoboticsBackend.Module.Users;
import com.example.RoboticsBackend.Repository.AdminRepository;
import com.example.RoboticsBackend.Repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class SignUpService {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private AdminRepository adminRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public String signup(String email,String firstName,String lastName,String confirmPassword,String password,String profession) {
        try {
            // Check if user already exists
            Users existingUser = userRepository.findByEmail(email);
            if(existingUser != null) {
                return "You already signed up with this email";
            }

            Users user = Users.builder()
                    .email(email)
                    .Name(firstName+" "+lastName)
                    .profession(profession)
                    .password(password)
                    .password(passwordEncoder.encode(password)) // ✅ Password encode karein
                    .build();

            userRepository.save(user);
            return "Signup successful";

        } catch (Exception e) {
            return "Signup not successful: " + e.getMessage();
        }
    }
    
    public String adminsignup(String email,String firstName,String lastName,String confirmPassword,String password,String profession) {
        try {
            // Check if user already exists
            Admin existingUser = adminRepository.findByEmail(email);
            if(existingUser != null) {
                return "You already signed up with this email";
            }

            Admin admin = Admin.builder()
                    .email(email)
                    .Name(firstName+" "+lastName)
                    .profession(profession)
                    .password(password)
                    .password(passwordEncoder.encode(password)) // ✅ Password encode karein
                    .build();

            adminRepository.save(admin);
            return "Signup successful";

        } catch (Exception e) {
            return "Signup not successful: " + e.getMessage();
        }
    }
}