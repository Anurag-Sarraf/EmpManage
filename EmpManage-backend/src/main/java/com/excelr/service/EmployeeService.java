
package com.excelr.service;

import java.util.List;
import java.util.Set;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Sort;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.excelr.entity.Employee;
import com.excelr.entity.EmployeeStatus;
import com.excelr.exception.DuplicateResourceException;
import com.excelr.exception.ResourceNotFoundException;
import com.excelr.mapper.EmployeeMapper;
import com.excelr.pagination.PageResponse;
import com.excelr.repo.EmployeeRepository;

@Service
public class EmployeeService {

    private final EmployeeRepository empRepo;

    private final EmployeeMapper employeeMapper;

    private static final Set<String> ALLOWED_SORT_FIELDS =
            Set.of("id", "name", "email", "department",
                   "designation", "salary", "joiningDate",
                   "status");

    private static final int MAX_PAGE_SIZE = 100;


    // Constructor Injection

    public EmployeeService(EmployeeRepository empRepo,
                           EmployeeMapper employeeMapper) {

        this.empRepo = empRepo;
        this.employeeMapper = employeeMapper;
    }


    // Add Employee

    @Transactional
    public Employee addEmployee(Employee employee) {

        if (empRepo.existsByEmailIgnoreCase(
                employee.getEmail())) {

            throw new DuplicateResourceException(
                    "Employee email already exists");
        }

        employee.setId(null);

        return empRepo.save(employee);
    }


    // Get Employee By ID

    public Employee getEmpById(Integer id) {

        return empRepo.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Employee not found with ID: " + id));
    }


    // Get All Employees

    public List<Employee> getAllEmployees() {

        return empRepo.findAll();
    }


    // Update Employee

    @Transactional
    public Employee updateEmployee(Employee employee) {

        Employee emp = getEmpById(employee.getId());

        Employee existingEmployee =
                empRepo.findByEmailIgnoreCase(
                        employee.getEmail());

        if (existingEmployee != null
                && !existingEmployee.getId().equals(emp.getId())) {

            throw new DuplicateResourceException(
                    "Email already belongs to another employee");
        }

        emp.setName(employee.getName());
        emp.setEmail(employee.getEmail());
        emp.setPhone(employee.getPhone());
        emp.setDepartment(employee.getDepartment());
        emp.setDesignation(employee.getDesignation());
        emp.setJoiningDate(employee.getJoiningDate());
        emp.setSalary(employee.getSalary());
        emp.setStatus(employee.getStatus());

        return empRepo.save(emp);
    }


    // Delete Employee

    @Transactional
    public void deleteEmpById(Integer id) {

        Employee employee = getEmpById(id);

        empRepo.delete(employee);
    }


    // Search Employee By Name

    public List<Employee> searchByName(String name) {

        return empRepo.findByNameContainingIgnoreCase(name);
    }


    // Filter Employees By Department

    public List<Employee> getEmployeesByDepartment(
            String department) {

        return empRepo.findByDepartmentIgnoreCase(department);
    }


    // Filter Employees By Status

    public List<Employee> getEmployeesByStatus(
            EmployeeStatus status) {

        return empRepo.findByStatus(status);
    }


    // Search Employees By Designation

    public List<Employee> searchByDesignation(
            String designation) {

        return empRepo.findByDesignationContainingIgnoreCase(
                designation);
    }


    // Pagination, Sorting, Searching and Filtering

    @Transactional(readOnly = true)
    public PageResponse<Employee> getPaginatedEmployees(
            int page,
            int size,
            String sortBy,
            String direction,
            String name,
            String department,
            EmployeeStatus status) {

        validatePaginationParameters(
                page, size, sortBy, direction);

        Sort.Direction sortDirection =
                direction.equalsIgnoreCase("asc")
                        ? Sort.Direction.ASC
                        : Sort.Direction.DESC;

        Sort sort = Sort.by(sortDirection, sortBy);

        if (!sortBy.equals("id")) {

            sort = sort.and(Sort.by("id").ascending());
        }

        Pageable pageable =
                PageRequest.of(page, size, sort);

        name = normalizeParameter(name);

        department = normalizeParameter(department);

        Page<Employee> employeePage =
                empRepo.searchAndFilterEmployees(
                        name, department, status, pageable);

        return new PageResponse<>(
                employeePage.getContent(),
                employeePage.getNumber(),
                employeePage.getSize(),
                employeePage.getTotalElements(),
                employeePage.getTotalPages(),
                employeePage.isFirst(),
                employeePage.isLast()
        );
    }


    // Validate Pagination and Sorting Parameters

    private void validatePaginationParameters(
            int page,
            int size,
            String sortBy,
            String direction) {

        if (page < 0) {

            throw new IllegalArgumentException(
                    "Page number cannot be negative");
        }

        if (size < 1 || size > MAX_PAGE_SIZE) {

            throw new IllegalArgumentException(
                    "Page size must be between 1 and "
                    + MAX_PAGE_SIZE);
        }

        if ((long) page * size > Integer.MAX_VALUE) {

            throw new IllegalArgumentException(
                    "Requested page offset is too large");
        }

        if (sortBy == null
                || !ALLOWED_SORT_FIELDS.contains(sortBy)) {

            throw new IllegalArgumentException(
                    "Invalid sorting field: " + sortBy);
        }

        if (!"asc".equalsIgnoreCase(direction)
                && !"desc".equalsIgnoreCase(direction)) {

            throw new IllegalArgumentException(
                    "Sort direction must be asc or desc");
        }


        // Only Admin can sort by salary

        if ("salary".equals(sortBy)
                && !employeeMapper.isAdmin()) {

            throw new IllegalArgumentException(
                    "Only Admin can sort employees by salary");
        }


        // Guests cannot sort by email

        if ("email".equals(sortBy)
                && !employeeMapper.isAdmin()
                && !employeeMapper.isEmployee()) {

            throw new IllegalArgumentException(
                    "Guests cannot sort employees by email");
        }
    }


    // Normalize Optional Parameters

    private String normalizeParameter(String value) {

        if (value == null || value.isBlank()) {

            return null;
        }

        return value.trim();
    }
}