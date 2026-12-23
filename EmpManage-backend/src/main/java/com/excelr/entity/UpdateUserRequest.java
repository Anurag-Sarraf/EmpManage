package com.excelr.entity;

import com.fasterxml.jackson.annotation.JsonProperty;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import jakarta.validation.constraints.Pattern;

public class UpdateUserRequest {

    @NotBlank(message = "First name is required")
    @Size(max = 50)
    private String firstname;

    @NotBlank(message = "Last name is required")
    @Size(max = 50)
    private String lastname;

    @NotBlank(message = "Username is required")
    @Size(min = 4, max = 50)
    private String username;

    @Size(min = 8, message = "Password must contain at least 8 characters")
    @Pattern(regexp = "(?s).*\\S.*",
             message = "Password cannot contain only whitespace")
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private String password;

    public UpdateUserRequest() {
        super();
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
}