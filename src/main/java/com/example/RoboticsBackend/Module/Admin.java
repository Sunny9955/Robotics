package com.example.RoboticsBackend.Module;

import java.util.Collection;
import java.util.List;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;


import jakarta.persistence.CascadeType;
import jakarta.persistence.Entity;
import jakarta.persistence.Id;
import jakarta.persistence.OneToMany;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Entity
@Data
@AllArgsConstructor
@NoArgsConstructor
@Builder
public class Admin implements UserDetails{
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
    @OneToMany(mappedBy = "admin", cascade = CascadeType.ALL)
    private List<Tasks> tasks;
    
    @OneToMany(mappedBy="admin",cascade=CascadeType.ALL)
    private List<Lecture> lecture;
}