package com.example.RoboticsBackend.Module;

import lombok.Builder;
import lombok.Data;
@Data
@Builder
public class JwtRequest {
    String email;
    String password;
    String role;
}
