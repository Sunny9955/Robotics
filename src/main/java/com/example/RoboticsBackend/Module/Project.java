package com.example.RoboticsBackend.Module;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String Name;
    private String description;
    private String purpose;
    private String image;
    private String video;
    private String tags;
    private String duration;
    private String difficulty_level;
    private String category;
    @ManyToOne(fetch = FetchType.LAZY)
    
    @JoinColumn(name = "user_email", referencedColumnName = "email")
    @JsonIgnore
    private Users user;
}