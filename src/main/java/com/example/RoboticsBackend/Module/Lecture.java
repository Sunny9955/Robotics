package com.example.RoboticsBackend.Module;

import com.fasterxml.jackson.annotation.JsonIgnore;

import jakarta.persistence.Entity;
import jakarta.persistence.FetchType;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.JoinColumn;
import jakarta.persistence.ManyToOne;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder

public class Lecture {
	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;
    private String title;
    private String description;
    private String video;
    private String thumbnail_Image;
    private String duration;
    private String tag;
    private String category;
@ManyToOne(fetch = FetchType.LAZY)
    
    @JoinColumn(name = "admin_email", referencedColumnName = "email")
    @JsonIgnore
    private Admin admin;

}
