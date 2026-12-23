package com.excelr.mapper;

import java.util.List;

import org.springframework.security.authentication.AnonymousAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;

import com.excelr.dto.EmployeeResponse;
import com.excelr.entity.Employee;
import com.excelr.pagination.PageResponse;

@Component
public class EmployeeMapper {

    // Check Admin role

    public boolean isAdmin() {

        return hasAuthority("ROLE_ADMIN");
    }


    // Check Employee role

    public boolean isEmployee() {

        return hasAuthority("ROLE_EMPLOYEE");
    }


    // Check authenticated user's authority

    private boolean hasAuthority(String authority) {

        Authentication authentication =
                SecurityContextHolder.getContext()
                        .getAuthentication();

        if (authentication == null
                || !authentication.isAuthenticated()
                || authentication instanceof AnonymousAuthenticationToken) {

            return false;
        }

        return authentication.getAuthorities()
                .stream()
                .anyMatch(a ->
                        authority.equals(a.getAuthority()));
    }


    // Convert Employee into EmployeeResponse

    public EmployeeResponse toResponse(Employee employee) {

        EmployeeResponse response = new EmployeeResponse();


        // Public information

        response.setId(employee.getId());
        response.setName(employee.getName());
        response.setDepartment(employee.getDepartment());
        response.setDesignation(employee.getDesignation());
        response.setJoiningDate(employee.getJoiningDate());
        response.setStatus(employee.getStatus());


        // Admin information

        if (isAdmin()) {

            response.setEmail(employee.getEmail());
            response.setPhone(employee.getPhone());
            response.setSalary(employee.getSalary());
        }


        // Employee information

        else if (isEmployee()) {

            response.setEmail(employee.getEmail());
        }

        return response;
    }


    // Convert list of employees

    public List<EmployeeResponse> toResponseList(
            List<Employee> employees) {

        return employees.stream()
                .map(this::toResponse)
                .toList();
    }


    // Convert paginated employees

    public PageResponse<EmployeeResponse> toPageResponse(
            PageResponse<Employee> employeePage) {

        return new PageResponse<>(
                toResponseList(employeePage.getContent()),
                employeePage.getPageNumber(),
                employeePage.getPageSize(),
                employeePage.getTotalElements(),
                employeePage.getTotalPages(),
                employeePage.isFirst(),
                employeePage.isLast()
        );
    }
}