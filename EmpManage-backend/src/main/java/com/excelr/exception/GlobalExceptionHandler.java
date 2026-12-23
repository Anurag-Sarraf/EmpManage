package com.excelr.exception;

import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.http.converter.HttpMessageNotReadableException;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.method.annotation.MethodArgumentTypeMismatchException;

@RestControllerAdvice
public class GlobalExceptionHandler {

    private static final Logger logger =
            LoggerFactory.getLogger(
                    GlobalExceptionHandler.class);


    // =====================================
    // Resource Not Found Exception
    // =====================================

    @ExceptionHandler(ResourceNotFoundException.class)
    public ResponseEntity<Map<String, Object>>
            handleResourceNotFoundException(
                    ResourceNotFoundException ex) {

        return buildResponse(
                HttpStatus.NOT_FOUND,
                ex.getMessage()
        );
    }


    // =====================================
    // Duplicate Resource Exception
    // =====================================

    @ExceptionHandler(DuplicateResourceException.class)
    public ResponseEntity<Map<String, Object>>
            handleDuplicateResourceException(
                    DuplicateResourceException ex) {

        return buildResponse(
                HttpStatus.CONFLICT,
                ex.getMessage()
        );
    }


    // =====================================
    // Invalid Login Credentials
    // =====================================

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<Map<String, Object>>
            handleBadCredentialsException(
                    BadCredentialsException ex) {

        return buildResponse(
                HttpStatus.UNAUTHORIZED,
                "Invalid username or password"
        );
    }


    // =====================================
    // Entity and DTO Validation
    // =====================================

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<Map<String, Object>>
            handleValidationException(
                    MethodArgumentNotValidException ex) {

        Map<String, String> errors =
                new LinkedHashMap<>();

        ex.getBindingResult()
                .getFieldErrors()
                .forEach(error ->
                        errors.putIfAbsent(
                                error.getField(),
                                error.getDefaultMessage()
                        )
                );

        Map<String, Object> response =
                new LinkedHashMap<>();

        response.put("timestamp", LocalDateTime.now());
        response.put("status", 400);
        response.put("error", "Bad Request");
        response.put("message", "Validation failed");
        response.put("errors", errors);

        return ResponseEntity
                .badRequest()
                .body(response);
    }


    // =====================================
    // Invalid Pagination and Other Arguments
    // =====================================

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, Object>>
            handleIllegalArgumentException(
                    IllegalArgumentException ex) {

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                ex.getMessage()
        );
    }


    // =====================================
    // Invalid Request Parameter Type
    // =====================================

    @ExceptionHandler(MethodArgumentTypeMismatchException.class)
    public ResponseEntity<Map<String, Object>>
            handleTypeMismatchException(
                    MethodArgumentTypeMismatchException ex) {

        String parameter = ex.getName();

        String message;

        switch (parameter) {

            case "page":
                message = "Page number must be a valid integer";
                break;

            case "size":
                message = "Page size must be a valid integer";
                break;

            case "status":
                message = "Invalid employee status. "
                        + "Allowed values are ACTIVE and INACTIVE";
                break;

            case "role":
                message = "Invalid user role. "
                        + "Allowed values are ADMIN and EMPLOYEE";
                break;

            case "id":
                message = "ID must be a valid integer";
                break;

            default:
                message = "Invalid value for parameter: "
                        + parameter;
        }

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                message
        );
    }


    // =====================================
    // Invalid JSON Request
    // =====================================

    @ExceptionHandler(HttpMessageNotReadableException.class)
    public ResponseEntity<Map<String, Object>>
            handleHttpMessageNotReadableException(
                    HttpMessageNotReadableException ex) {

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                "Invalid request body or unsupported data format"
        );
    }


    // =====================================
    // Database Integrity Violation
    // =====================================

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<Map<String, Object>>
            handleDataIntegrityViolationException(
                    DataIntegrityViolationException ex) {

        logger.warn("Database integrity violation");

        return buildResponse(
                HttpStatus.CONFLICT,
                "Request violates a database constraint"
        );
    }


    // =====================================
    // Unexpected Application Exceptions
    // =====================================

    @ExceptionHandler(Exception.class)
    public ResponseEntity<Map<String, Object>>
            handleGlobalException(Exception ex) {

        logger.error("Unexpected application error", ex);

        return buildResponse(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "Something went wrong. Please try again later."
        );
    }


    // =====================================
    // Common Error Response Builder
    // =====================================

    private ResponseEntity<Map<String, Object>>
            buildResponse(
                    HttpStatus status,
                    String message) {

        Map<String, Object> response =
                new LinkedHashMap<>();

        response.put("timestamp", LocalDateTime.now());
        response.put("status", status.value());
        response.put("error", status.getReasonPhrase());
        response.put("message", message);

        return ResponseEntity
                .status(status)
                .body(response);
    }
}