
package com.excelr.entity;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.NotBlank;

public class LoginRequest {

    @NotBlank(message = "Username is required")
    private String username;

    @NotBlank(message = "Password is required")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    // Default Constructor

    public LoginRequest() {
        super();
    }

    // Parameterized Constructor

    public LoginRequest(String username, String password) {
        super();
        this.username = username;
        this.password = password;
    }

    // Getters and Setters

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

    // toString Method

    @Override
    public String toString() {
        return "LoginRequest [username=" + username
                + ", password=PROTECTED]";
    }
}
