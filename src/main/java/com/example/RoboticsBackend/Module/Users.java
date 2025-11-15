package com.example.RoboticsBackend.Module;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Users implements UserDetails {
    @Id
    private String email;
    private String Name;
    private String password;
    private String profession;


    

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        return null;
    }
    public String getEmail()
    {
        return email;
    }
    @Override
    public String getUsername() {
        return Name;
    }
    @Override
    public String getPassword()
    {
        return password;
    }
    @Override
    public boolean isAccountNonExpired() {
        return true;
    }

    @Override
    public boolean isAccountNonLocked() {
        return true;
    }

    @Override
    public boolean isCredentialsNonExpired() {
        return true;
    }

    @Override
    public boolean isEnabled() {
        return true;
    }
    @OneToMany(mappedBy = "user", cascade = CascadeType.ALL)
    private List<Project> projects;



	

}