package com.excelr.service;

import java.util.ArrayList;
import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.excelr.dto.DashboardSummary;
import com.excelr.dto.DepartmentStats;
import com.excelr.dto.EmployeeResponse;
import com.excelr.dto.EmployeeStatusStats;

import com.excelr.entity.EmployeeStatus;
import com.excelr.entity.Role;

import com.excelr.mapper.EmployeeMapper;

import com.excelr.repo.EmployeeRepository;
import com.excelr.repo.UserRepository;

@Service
@Transactional(readOnly = true)
public class DashboardService {

    private final EmployeeRepository empRepo;

    private final UserRepository userRepo;

    private final EmployeeMapper employeeMapper;


    // Constructor Injection

    public DashboardService(
            EmployeeRepository empRepo,
            UserRepository userRepo,
            EmployeeMapper employeeMapper) {

        this.empRepo = empRepo;
        this.userRepo = userRepo;
        this.employeeMapper = employeeMapper;
    }


    // Dashboard Summary

    public DashboardSummary getDashboardSummary() {

        long totalEmployees = empRepo.count();

        long activeEmployees =
                empRepo.countByStatus(EmployeeStatus.ACTIVE);

        long inactiveEmployees =
                empRepo.countByStatus(EmployeeStatus.INACTIVE);

        long totalDepartments =
                empRepo.countDistinctDepartments();


        // Confidential User Statistics

        Long totalUsers = null;

        Long totalAdmins = null;

        Long totalEmployeeUsers = null;


        // Only Admin can access User Statistics

        if (employeeMapper.isAdmin()) {

            totalUsers = userRepo.count();

            totalAdmins =
                    userRepo.countByRole(Role.ADMIN);

            totalEmployeeUsers =
                    userRepo.countByRole(Role.EMPLOYEE);
        }


        return new DashboardSummary(
                totalEmployees,
                activeEmployees,
                inactiveEmployees,
                totalDepartments,
                totalUsers,
                totalAdmins,
                totalEmployeeUsers
        );
    }


    // Department Statistics

    public List<DepartmentStats> getDepartmentStats() {

        List<Object[]> results =
                empRepo.countEmployeesByDepartment();

        List<DepartmentStats> departmentStats =
                new ArrayList<>();

        for (Object[] row : results) {

            String department = (String) row[0];

            long employeeCount = (Long) row[1];

            DepartmentStats stats =
                    new DepartmentStats(
                            department,
                            employeeCount);

            departmentStats.add(stats);
        }

        return departmentStats;
    }


    // Employee Status Statistics

    public List<EmployeeStatusStats>
            getEmployeeStatusStats() {

        long activeEmployees =
                empRepo.countByStatus(EmployeeStatus.ACTIVE);

        long inactiveEmployees =
                empRepo.countByStatus(EmployeeStatus.INACTIVE);

        List<EmployeeStatusStats> statusStats =
                new ArrayList<>();

        statusStats.add(
                new EmployeeStatusStats(
                        EmployeeStatus.ACTIVE,
                        activeEmployees));

        statusStats.add(
                new EmployeeStatusStats(
                        EmployeeStatus.INACTIVE,
                        inactiveEmployees));

        return statusStats;
    }


    // Recent Employees with Role-Based Information

    public List<EmployeeResponse> getRecentEmployees() {

        return employeeMapper.toResponseList(
                empRepo.findTop5ByOrderByIdDesc());
    }
}