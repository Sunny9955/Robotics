package com.example.RoboticsBackend.Repository;


import com.example.RoboticsBackend.Module.Admin;
import com.example.RoboticsBackend.Module.Users;


import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.web.bind.annotation.RestController;

@Repository
public interface AdminRepository extends JpaRepository<Admin,String> {
    
    
    @Query("Select u from Admin u where u.email=:email")
    Admin findByEmail(@Param("email")String email);
    
    
}