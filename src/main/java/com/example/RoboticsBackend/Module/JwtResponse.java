package com.example.RoboticsBackend.Module;

import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class JwtResponse {
    String token;
    String username;
}