package com.excelr.dto;

import com.excelr.entity.EmployeeStatus;

public class EmployeeStatusStats {

    private EmployeeStatus status;
    private long employeeCount;

    // No-argument constructor
    public EmployeeStatusStats() {
        super();
    }

    // Parameterized constructor
    public EmployeeStatusStats(EmployeeStatus status,
                               long employeeCount) {

        this.status = status;
        this.employeeCount = employeeCount;
    }

    // Getters and setters
    public EmployeeStatus getStatus() {
        return status;
    }

    public void setStatus(EmployeeStatus status) {
        this.status = status;
    }

    public long getEmployeeCount() {
        return employeeCount;
    }

    public void setEmployeeCount(long employeeCount) {
        this.employeeCount = employeeCount;
    }

    @Override
    public String toString() {
        return "EmployeeStatusStats [status=" + status
                + ", employeeCount=" + employeeCount + "]";
    }
}
