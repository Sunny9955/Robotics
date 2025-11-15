package com.example.RoboticsBackend.Repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.RoboticsBackend.Module.Lecture;

@Repository
public interface LectureRepository extends JpaRepository<Lecture,Long> {

}
