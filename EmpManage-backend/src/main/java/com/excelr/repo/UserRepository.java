package com.excelr.repo;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.excelr.entity.Role;
import com.excelr.entity.User;

@Repository
public interface UserRepository
        extends JpaRepository<User, Integer> {

    // Find user by username
    User findByUsername(String username);

    // Check whether username already exists
    boolean existsByUsername(String username);

    // Retrieve users based on role
    List<User> findByRole(Role role);

    // Count users based on role
    long countByRole(Role role);
}