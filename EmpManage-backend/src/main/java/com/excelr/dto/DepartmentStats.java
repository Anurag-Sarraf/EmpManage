package com.excelr.dto;

public class DepartmentStats {

    private String department;
    private long employeeCount;

    // No-argument constructor
    public DepartmentStats() {
        super();
    }

    // Parameterized constructor
    public DepartmentStats(String department,
                           long employeeCount) {

        this.department = department;
        this.employeeCount = employeeCount;
    }

    // Getters and setters
    public String getDepartment() {
        return department;
    }

    public void setDepartment(String department) {
        this.department = department;
    }

    public long getEmployeeCount() {
        return employeeCount;
    }

    public void setEmployeeCount(long employeeCount) {
        this.employeeCount = employeeCount;
    }

    @Override
    public String toString() {
        return "DepartmentStats [department=" + department
                + ", employeeCount=" + employeeCount + "]";
    }
}