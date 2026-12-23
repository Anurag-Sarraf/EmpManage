package com.excelr.service;

import java.util.List;
import java.util.Optional;
import java.nio.charset.StandardCharsets;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.excelr.entity.Role;
import com.excelr.entity.User;

import com.excelr.exception.DuplicateResourceException;
import com.excelr.exception.ResourceNotFoundException;

import com.excelr.repo.UserRepository;

@Service
public class UserService {

    private final BCryptPasswordEncoder bCryptPasswordEncoder;

    private final UserRepository userRepo;


    // Constructor Injection

    public UserService(
            BCryptPasswordEncoder bCryptPasswordEncoder,
            UserRepository userRepo) {

        this.bCryptPasswordEncoder = bCryptPasswordEncoder;
        this.userRepo = userRepo;
    }


    // Get All Users

    public List<User> getUsers() {

        return userRepo.findAll();
    }


    // Get User By ID

    public Optional<User> getUser(Integer id) {

        return userRepo.findById(id);
    }


    // Get User By Username

    public User getUserByUsername(String username) {

        User user = userRepo.findByUsername(username);

        if (user == null) {

            throw new ResourceNotFoundException(
                    "User not found");
        }

        return user;
    }


    // Register User

    @Transactional
    public User addUser(User user) {

        if (userRepo.existsByUsername(
                user.getUsername())) {

            throw new DuplicateResourceException(
                    "Username already exists");
        }

        user.setId(null);


        // Public Registration Always Creates Employee

        user.setRole(Role.EMPLOYEE);

        validatePasswordLength(user.getPassword());

        user.setPassword(
                bCryptPasswordEncoder.encode(
                        user.getPassword()));

        return userRepo.save(user);
    }


    // Update User

    @Transactional
    public User updateUser(User user) {

        User existingUser =
                userRepo.findById(user.getId())
                        .orElseThrow(() ->
                            new ResourceNotFoundException(
                                "User not found with ID: "
                                + user.getId()));

        User userWithSameUsername =
                userRepo.findByUsername(
                        user.getUsername());

        if (userWithSameUsername != null
                && !userWithSameUsername.getId()
                        .equals(existingUser.getId())) {

            throw new DuplicateResourceException(
                    "Username already exists");
        }

        existingUser.setFirstname(
                user.getFirstname());

        existingUser.setLastname(
                user.getLastname());

        existingUser.setUsername(
                user.getUsername());


        // Password is Optional During Update

        if (user.getPassword() != null
                && !user.getPassword().isBlank()) {

            validatePasswordLength(user.getPassword());

            existingUser.setPassword(
                    bCryptPasswordEncoder.encode(
                            user.getPassword()));
        }


        // Existing Role Remains Unchanged

        return userRepo.save(existingUser);
    }


    // Delete User

    @Transactional
    public void deleteUser(Integer id) {

        User user = userRepo.findById(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "User not found with ID: " + id));

        userRepo.delete(user);
    }


    // Get Users By Role

    public List<User> getUsersByRole(Role role) {

        return userRepo.findByRole(role);
    }


    // Count All Users

    public long countUsers() {

        return userRepo.count();
    }


    // Count Users By Role

    public long countUsersByRole(Role role) {

        return userRepo.countByRole(role);
    }


    // Validate BCrypt Password Length

    private void validatePasswordLength(String password) {

        if (password == null || password.isBlank()) {

            throw new IllegalArgumentException(
                    "Password is required");
        }

        if (password.getBytes(
                StandardCharsets.UTF_8).length > 72) {

            throw new IllegalArgumentException(
                    "Password cannot exceed 72 bytes");
        }
    }
}