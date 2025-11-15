package com.example.RoboticsBackend.Security;


import com.example.RoboticsBackend.Service.AdminService;
import com.example.RoboticsBackend.Service.LoginService;
import io.jsonwebtoken.Claims;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.web.authentication.WebAuthenticationDetailsSource;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class JwtAuthenticationFilter extends OncePerRequestFilter {

    @Autowired
    private JwtHelper jwtHelper;
    @Autowired
    private AdminService adminService;
    @Autowired
    private LoginService loginService;

    @Override
    protected void doFilterInternal(HttpServletRequest request ,HttpServletResponse response,FilterChain filterChain) throws ServletException,IOException{
        String authHeader= request.getHeader("Authorization");
        if(authHeader!=null&&authHeader.startsWith("Bearer "))
        {
            String token=authHeader.substring(7);

            try{
                Claims claims=jwtHelper.getAllClaimsFromToken(token);
                String username=claims.getSubject();
                List<String>roles=claims.get("roles",List.class);
                if(username!=null&&SecurityContextHolder.getContext().getAuthentication()==null)
                {
                    UserDetails userDetails=loadUserByRole(username,roles);
                    if(jwtHelper.validateToken(token,userDetails))
                    {
                        List<SimpleGrantedAuthority> authorities=roles.stream().map(SimpleGrantedAuthority::new).collect(Collectors.toList());
                        UsernamePasswordAuthenticationToken authentication=new UsernamePasswordAuthenticationToken(userDetails,null,authorities);
                        authentication.setDetails(new WebAuthenticationDetailsSource().buildDetails(request));

                        SecurityContextHolder.getContext().setAuthentication(authentication);
                    }
                }
            } catch (Exception e) {
                logger.error("JWT Authentication Error", e);
            }
        }
        filterChain.doFilter(request, response);
    }

    private UserDetails loadUserByRole(String username, List<String> roles) {
        if (roles.contains("ROLE_ADMIN")) {
            return adminService.loadUserByUsername(username);
        }
        return loginService.loadUserByUsername(username);
    }
}