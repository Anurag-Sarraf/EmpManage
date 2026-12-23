
package com.excelr.entity;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Column;
import jakarta.persistence.Enumerated;
import jakarta.persistence.EnumType;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

@Entity
public class User {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Integer id;


    @NotBlank(message = "First name is required")
    @Size(max = 50,
          message = "First name cannot exceed 50 characters")
    @Column(nullable = false, length = 50)
    private String firstname;


    @NotBlank(message = "Last name is required")
    @Size(max = 50,
          message = "Last name cannot exceed 50 characters")
    @Column(nullable = false, length = 50)
    private String lastname;


    @NotBlank(message = "Username is required")
    @Size(min = 4, max = 50,
          message = "Username must contain 4 to 50 characters")
    @Column(nullable = false, unique = true, length = 50)
    private String username;


    @NotBlank(message = "Password is required")
    @Size(min = 8,
          message = "Password must contain at least 8 characters")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    @Column(nullable = false, length = 255)
    private String password;


    @Enumerated(EnumType.STRING)
    @JsonProperty(access = JsonProperty.Access.READ_ONLY)
    @Column(nullable = false, length = 20)
    private Role role = Role.EMPLOYEE;


    // Default Constructor

    public User() {
        super();
    }


    // Parameterized Constructor

    public User(Integer id, String firstname,
                String lastname, String username,
                String password) {

        super();

        this.id = id;
        this.firstname = firstname;
        this.lastname = lastname;
        this.username = username;
        this.password = password;
    }


    // Getters and Setters

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getFirstname() {
        return firstname;
    }

    public void setFirstname(String firstname) {
        this.firstname = firstname;
    }

    public String getLastname() {
        return lastname;
    }

    public void setLastname(String lastname) {
        this.lastname = lastname;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }

    public String getPassword() {
        return password;
    }

    public void setPassword(String password) {
        this.password = password;
    }

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }


    // toString Method

    @Override
    public String toString() {

        return "User [id=" + id
                + ", firstname=" + firstname
                + ", lastname=" + lastname
                + ", username=" + username
                + ", role=" + role + "]";
    }
}