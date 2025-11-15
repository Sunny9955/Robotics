package com.example.RoboticsBackend.Controller;

import com.example.RoboticsBackend.Service.CloudinaryService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
public class CloudinaryUploader {
        @Autowired
        private CloudinaryService cloudinaryService;
        @PostMapping("/cloudinary/upload")
        public String uploadImage(@RequestParam("image") MultipartFile file)
        {
            return cloudinaryService.upload(file);
        }
}
