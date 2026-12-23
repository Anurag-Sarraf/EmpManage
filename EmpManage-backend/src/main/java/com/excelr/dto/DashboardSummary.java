package com.excelr.dto;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public class DashboardSummary {

    private long totalEmployees;
    private long activeEmployees;
    private long inactiveEmployees;
    private long totalDepartments;

    private Long totalUsers;
    private Long totalAdmins;
    private Long totalEmployeeUsers;


    // Default Constructor

    public DashboardSummary() {

        super();
    }


    // Parameterized Constructor

    public DashboardSummary(
            long totalEmployees,
            long activeEmployees,
            long inactiveEmployees,
            long totalDepartments,
            Long totalUsers,
            Long totalAdmins,
            Long totalEmployeeUsers) {

        super();

        this.totalEmployees = totalEmployees;
        this.activeEmployees = activeEmployees;
        this.inactiveEmployees = inactiveEmployees;
        this.totalDepartments = totalDepartments;
        this.totalUsers = totalUsers;
        this.totalAdmins = totalAdmins;
        this.totalEmployeeUsers = totalEmployeeUsers;
    }


    // Getters and Setters

    public long getTotalEmployees() {

        return totalEmployees;
    }

    public void setTotalEmployees(long totalEmployees) {

        this.totalEmployees = totalEmployees;
    }

    public long getActiveEmployees() {

        return activeEmployees;
    }

    public void setActiveEmployees(long activeEmployees) {

        this.activeEmployees = activeEmployees;
    }

    public long getInactiveEmployees() {

        return inactiveEmployees;
    }

    public void setInactiveEmployees(long inactiveEmployees) {

        this.inactiveEmployees = inactiveEmployees;
    }

    public long getTotalDepartments() {

        return totalDepartments;
    }

    public void setTotalDepartments(long totalDepartments) {

        this.totalDepartments = totalDepartments;
    }

    public Long getTotalUsers() {

        return totalUsers;
    }

    public void setTotalUsers(Long totalUsers) {

        this.totalUsers = totalUsers;
    }

    public Long getTotalAdmins() {

        return totalAdmins;
    }

    public void setTotalAdmins(Long totalAdmins) {

        this.totalAdmins = totalAdmins;
    }

    public Long getTotalEmployeeUsers() {

        return totalEmployeeUsers;
    }

    public void setTotalEmployeeUsers(Long totalEmployeeUsers) {

        this.totalEmployeeUsers = totalEmployeeUsers;
    }


    // toString Method

    @Override
    public String toString() {

        return "DashboardSummary [totalEmployees="
                + totalEmployees
                + ", activeEmployees=" + activeEmployees
                + ", inactiveEmployees=" + inactiveEmployees
                + ", totalDepartments=" + totalDepartments
                + "]";
    }
}