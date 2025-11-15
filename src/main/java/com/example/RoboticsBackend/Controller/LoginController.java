package com.example.RoboticsBackend.Controller;


import com.example.RoboticsBackend.Module.JwtRequest;
import com.example.RoboticsBackend.Module.JwtResponse;
import com.example.RoboticsBackend.Module.Users;
import com.example.RoboticsBackend.Security.JwtHelper;
import com.example.RoboticsBackend.Service.AdminService;
import com.example.RoboticsBackend.Service.LoginService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import java.util.Arrays;
import java.util.Date;

@RestController
public class LoginController {
    @Autowired
    private LoginService loginService;
    @Autowired
    PasswordEncoder passwordEncoder;
    @Autowired
    private JwtHelper jwtHelper;
    @Autowired
    private AdminService adminService;
    @Autowired
    private AuthenticationManager authenticationManager;
    @PostMapping("/public/login")
    public ResponseEntity<JwtResponse> login(@RequestBody JwtRequest jwtRequest) {
        this.doAuthenticate(jwtRequest.getEmail(), jwtRequest.getPassword(), jwtRequest.getRole());

        UserDetails userDetails;
        if ("USER".equals(jwtRequest.getRole())) {
            userDetails = loginService.loadUserByUsername(jwtRequest.getEmail());
        } else if ("ADMIN".equals(jwtRequest.getRole())) {
            userDetails = adminService.loadUserByUsername(jwtRequest.getEmail());
        } else {
            throw new BadCredentialsException("Invalid role specified");
        }

        String token = jwtHelper.generateToken(userDetails);
        JwtResponse response = JwtResponse.builder()
                .token(token)
                .username(userDetails.getUsername())
                .build();
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
    public void doAuthenticate(String username, String password, String role) {
        UserDetails userDetails;

        if ("USER".equals(role)) {
            userDetails = loginService.loadUserByUsername(username);
        } else if ("ADMIN".equals(role)) {
            userDetails = adminService.loadUserByUsername(username);
        } else {
            throw new BadCredentialsException("Invalid role specified");
        }

//
//        System.out.println("Input password: " + password);
//        System.out.println("Stored password: " + userDetails.getPassword());
//        System.out.println("Password matches: " + passwordEncoder.matches(password, userDetails.getPassword()));

        if (!passwordEncoder.matches(password, userDetails.getPassword())) {
            throw new BadCredentialsException("Invalid Username or Password!!");
        }
    }
    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<String> handleBadCredentialsException() {
        return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Credentials Invalid!!");
    }
}
