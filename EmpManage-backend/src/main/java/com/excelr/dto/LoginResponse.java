package com.excelr.dto;

import com.excelr.entity.Role;

public class LoginResponse {

    private String message;

    private Integer id;

    private String firstname;

    private String lastname;

    private String username;

    private Role role;


    // Default Constructor

    public LoginResponse() {
        super();
    }


    // Parameterized Constructor

    public LoginResponse(String message,
                         Integer id,
                         String firstname,
                         String lastname,
                         String username,
                         Role role) {

        super();

        this.message = message;
        this.id = id;
        this.firstname = firstname;
        this.lastname = lastname;
        this.username = username;
        this.role = role;
    }


    // Getters and Setters

    public String getMessage() {
        return message;
    }

    public void setMessage(String message) {
        this.message = message;
    }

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

    public Role getRole() {
        return role;
    }

    public void setRole(Role role) {
        this.role = role;
    }


    // toString Method

    @Override
    public String toString() {

        return "LoginResponse [message=" + message
                + ", id=" + id
                + ", firstname=" + firstname
                + ", lastname=" + lastname
                + ", username=" + username
                + ", role=" + role + "]";
    }
}