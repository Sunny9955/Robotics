package com.example.RoboticsBackend.Controller;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;

@Controller
public class HomeController {
    
    @GetMapping("/")
    public String home() { return "index"; }
    @GetMapping("/index")
    public String i() { return "index"; }
    
    @GetMapping("/login")
    public String login() { 
    	return "login"; }
    
    @GetMapping("/signup")
    public String signup() { 
        return "signup"; 
    }
    
    @GetMapping("/addlecture")
    public String addlecture() { 
        return "addlecture"; 
    }
    @GetMapping("/addtask")
    public String addtask() { 
        return "addtask"; 
    }
    @GetMapping("/addproject")
    public String addproject()
    {
    	return "addproject";
    }
    @GetMapping("/profile")
    public String profile() { 
       
        return "profile"; 
    }
    
    @GetMapping("/projects") 
    public String projects() { return "projects"; }
    
    @GetMapping("/lectures")
    public String lectures() { return "lectures"; }
    
    @GetMapping("/blog")
    public String blog() { return "blog"; }
    
    @GetMapping("/about") 
    public String about() { return "about"; }
    
    @GetMapping("/contact")
    public String contact() { return "contact"; }
    
    @GetMapping("/tasks")
    public String tasks() {
    	return "tasks";
    }
}