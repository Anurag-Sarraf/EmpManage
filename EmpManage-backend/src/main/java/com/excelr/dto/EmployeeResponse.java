package com.excelr.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

import com.excelr.entity.EmployeeStatus;
import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class EmployeeResponse {

    private Integer id;

    private String name;

    private String email;

    private String phone;

    private String department;

    private String designation;

    private LocalDate joiningDate;

    private BigDecimal salary;

    private EmployeeStatus status;


    // Default Constructor

    public EmployeeResponse() {
        super();
    }


    // Parameterized Constructor

    public EmployeeResponse(Integer id,
                            String name,
                            String email,
                            String phone,
                            String department,
                            String designation,
                            LocalDate joiningDate,
                            BigDecimal salary,
                            EmployeeStatus status) {

        super();

        this.id = id;
        this.name = name;
        this.email = email;
        this.phone = phone;
        this.department = department;
        this.designation = designation;
        this.joiningDate = joiningDate;
        this.salary = salary;
        this.status = status;
    }


    // Getters and Setters

    public Integer getId() {
        return id;
    }

    public void setId(Integer id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getPhone() {
        return phone;
    }

    public void setPhone(String phone) {
        this.phone = phone;
    }

    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public String getDesignation() {
        return designation;
    }

    public void setDesignation(String designation) {
        this.designation = designation;
    }

    public LocalDate getJoiningDate() {
        return joiningDate;
    }

    public void setJoiningDate(LocalDate joiningDate) {
        this.joiningDate = joiningDate;
    }

    public BigDecimal getSalary() {
        return salary;
    }

    public void setSalary(BigDecimal salary) {
        this.salary = salary;
    }

    public EmployeeStatus getStatus() {
        return status;
    }

    public void setStatus(EmployeeStatus status) {
        this.status = status;
    }


    // toString Method

    @Override
    public String toString() {

        return "EmployeeResponse [id=" + id
                + ", name=" + name
                + ", department=" + department
                + ", designation=" + designation
                + ", joiningDate=" + joiningDate
                + ", status=" + status + "]";
    }
}
