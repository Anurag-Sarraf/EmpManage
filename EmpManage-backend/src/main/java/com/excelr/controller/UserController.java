package com.excelr.controller;

import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;

import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;

import org.springframework.security.web.context.SecurityContextRepository;
import org.springframework.security.web.csrf.CsrfToken;

import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.excelr.dto.LoginResponse;

import com.excelr.entity.LoginRequest;
import com.excelr.entity.UpdateUserRequest;
import com.excelr.entity.Role;
import com.excelr.entity.User;

import com.excelr.exception.ResourceNotFoundException;

import com.excelr.service.UserService;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import jakarta.servlet.http.HttpSession;

import jakarta.validation.Valid;

@RestController
public class UserController {

    private final UserService userService;

    private final AuthenticationManager authenticationManager;

    private final SecurityContextRepository securityContextRepository;


    // Constructor Injection

    public UserController(
            UserService userService,
            AuthenticationManager authenticationManager,
            SecurityContextRepository securityContextRepository) {

        this.userService = userService;
        this.authenticationManager = authenticationManager;
        this.securityContextRepository =
                securityContextRepository;
    }


    // Get CSRF Token

    @GetMapping("/csrf")
    public CsrfToken getCsrfToken(CsrfToken csrfToken) {

        return csrfToken;
    }


    // Register User

    @PostMapping("/register")
    public ResponseEntity<String> register(
            @Valid @RequestBody User user) {

        userService.addUser(user);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("User registered successfully");
    }


    // Secure Login

    @PostMapping("/login")
    public ResponseEntity<LoginResponse> login(

            @Valid @RequestBody LoginRequest loginRequest,

            HttpServletRequest request,

            HttpServletResponse response) {


        // Authenticate Username and Password

        Authentication authentication =
                authenticationManager.authenticate(

                    new UsernamePasswordAuthenticationToken(
                        loginRequest.getUsername(),
                        loginRequest.getPassword())
                );


        User user = userService.getUserByUsername(
                authentication.getName());


        // Invalidate Old Session

        HttpSession oldSession =
                request.getSession(false);

        if (oldSession != null) {

            oldSession.invalidate();
        }


        // Create New Session

        request.getSession(true);


        // Create Security Context

        SecurityContext context =
                SecurityContextHolder.createEmptyContext();

        context.setAuthentication(authentication);

        SecurityContextHolder.setContext(context);


        // Save Authentication in Session

        securityContextRepository.saveContext(
                context, request, response);


        // Return Login Response

        LoginResponse loginResponse =
                new LoginResponse(
                        "Login successful",
                        user.getId(),
                        user.getFirstname(),
                        user.getLastname(),
                        user.getUsername(),
                        user.getRole()
                );

        return ResponseEntity.ok(loginResponse);
    }


    // Secure Logout

    @PostMapping("/logout")
    public ResponseEntity<String> logout(
            HttpServletRequest request,
            HttpServletResponse response) {

        clearSession(request, response);

        return ResponseEntity.ok(
                "Logout successful");
    }


    // Get All Users - Admin Only

    @GetMapping("/users")
    public ResponseEntity<List<User>> getUsers() {

        return ResponseEntity.ok(
                userService.getUsers());
    }


    // Get Single User - Admin Only

    @GetMapping("/user/{id}")
    public ResponseEntity<User> getUser(
            @PathVariable Integer id) {

        User user = userService.getUser(id)
                .orElseThrow(() ->
                    new ResourceNotFoundException(
                        "User not found with ID: " + id));

        return ResponseEntity.ok(user);
    }


    // Update User - Admin Only

    @PutMapping("/update-user/{id}")
    public ResponseEntity<User> updateUser(

            @PathVariable Integer id,

            @Valid @RequestBody UpdateUserRequest updateRequest,

            Authentication authentication,

            HttpServletRequest request,

            HttpServletResponse response) {

        User currentUser =
                userService.getUserByUsername(
                        authentication.getName());

        User user = createUpdateUser(
                id, updateRequest);

        User updatedUser =
                userService.updateUser(user);


        // Invalidate Session if Admin Updates Own Account

        if (currentUser.getId().equals(id)) {

            clearSession(request, response);
        }

        return ResponseEntity.ok(updatedUser);
    }


    // Delete User - Admin Only

    @DeleteMapping("/delete/{id}")
    public ResponseEntity<Void> deleteUser(

            @PathVariable Integer id,

            Authentication authentication,

            HttpServletRequest request,

            HttpServletResponse response) {

        User currentUser =
                userService.getUserByUsername(
                        authentication.getName());

        userService.deleteUser(id);


        // Invalidate Session if Admin Deletes Own Account

        if (currentUser.getId().equals(id)) {

            clearSession(request, response);
        }

        return ResponseEntity.noContent().build();
    }


    // Get Users By Role - Admin Only

    @GetMapping("/users/role/{role}")
    public ResponseEntity<List<User>> getUsersByRole(
            @PathVariable Role role) {

        return ResponseEntity.ok(
                userService.getUsersByRole(role));
    }


    // Count Users - Admin Only

    @GetMapping("/users/count")
    public ResponseEntity<Long> countUsers() {

        return ResponseEntity.ok(
                userService.countUsers());
    }


    // Count Users By Role - Admin Only

    @GetMapping("/users/count/{role}")
    public ResponseEntity<Long> countUsersByRole(
            @PathVariable Role role) {

        return ResponseEntity.ok(
                userService.countUsersByRole(role));
    }


    // Get Own Profile

    @GetMapping("/me")
    public ResponseEntity<User> getMyProfile(
            Authentication authentication) {

        User user = userService.getUserByUsername(
                authentication.getName());

        return ResponseEntity.ok(user);
    }


    // Update Own Profile

    @PutMapping("/me")
    public ResponseEntity<User> updateMyProfile(

            @Valid @RequestBody UpdateUserRequest updateRequest,

            Authentication authentication,

            HttpServletRequest request,

            HttpServletResponse response) {

        User currentUser =
                userService.getUserByUsername(
                        authentication.getName());

        User user = createUpdateUser(
                currentUser.getId(), updateRequest);

        User updatedUser =
                userService.updateUser(user);


        // Login Again After Profile Update

        clearSession(request, response);

        return ResponseEntity.ok(updatedUser);
    }


    // Convert Update Request into User

    private User createUpdateUser(
            Integer id,
            UpdateUserRequest updateRequest) {

        User user = new User();

        user.setId(id);

        user.setFirstname(
                updateRequest.getFirstname());

        user.setLastname(
                updateRequest.getLastname());

        user.setUsername(
                updateRequest.getUsername());

        user.setPassword(
                updateRequest.getPassword());

        return user;
    }


    // Clear Authentication and Session

    private void clearSession(
            HttpServletRequest request,
            HttpServletResponse response) {

        SecurityContextHolder.clearContext();

        securityContextRepository.saveContext(
                SecurityContextHolder.createEmptyContext(),
                request,
                response);

        HttpSession session =
                request.getSession(false);

        if (session != null) {

            session.invalidate();
        }
    }
}