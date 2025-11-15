package com.example.RoboticsBackend.Repository;


import com.example.RoboticsBackend.Module.Users;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

@Repository
public interface UserRepository extends JpaRepository<Users,String> {
    @Query("Select u from Users u where u.Name=:username")
    Users findByUsername(@Param("Name")String username);

    @Query("Select u from Users u where u.email=:email")
    Users findByEmail(@Param("email")String email);
}
