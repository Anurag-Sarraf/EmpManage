
package com.excelr.config;

import java.util.Collection;
import java.util.Collections;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.excelr.entity.User;

public class UserPrinciple implements UserDetails {

    private static final long serialVersionUID = 1L;

    private final User user;


    // Constructor

    public UserPrinciple(User user) {

        this.user = user;
    }


    // Return user role

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {

        return Collections.singleton(
                new SimpleGrantedAuthority(
                        "ROLE_" + user.getRole().name()
                )
        );
    }


    // Return password

    @Override
    public String getPassword() {

        return user.getPassword();
    }


    // Return username

    @Override
    public String getUsername() {

        return user.getUsername();
    }


    // Account status methods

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
}