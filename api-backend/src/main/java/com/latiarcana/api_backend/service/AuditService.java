package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.AuditLog;
import com.latiarcana.api_backend.repository.AuditLogRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

/**
 * Service for logging security and business audit events
 */
@Service
public class AuditService {

    private static final Logger securityLogger = LoggerFactory.getLogger("SECURITY_AUDIT");
    private static final Logger logger = LoggerFactory.getLogger(AuditService.class);

    @Autowired
    private AuditLogRepository auditLogRepository;

    /**
     * Log successful login attempt
     */
    public void logLoginSuccess(String email, String ipAddress) {
        String message = String.format("LOGIN_SUCCESS | User: %s | IP: %s", email, ipAddress);
        securityLogger.info(message);
        logger.info(message);
    }

    /**
     * Log failed login attempt
     */
    public void logLoginFailure(String email, String ipAddress, String reason) {
        String message = String.format("LOGIN_FAILED | User: %s | IP: %s | Reason: %s", email, ipAddress, reason);
        securityLogger.warn(message);
        logger.warn(message);
    }

    /**
     * Log user registration
     */
    public void logRegistration(String email, String ipAddress) {
        String message = String.format("USER_REGISTERED | Email: %s | IP: %s", email, ipAddress);
        securityLogger.info(message);
        logger.info(message);
    }

    /**
     * Log order status change
     */
    public void logOrderStatusChange(Long orderId, String previousStatus, String newStatus, String details) {
        AuditLog auditLog = new AuditLog();
        auditLog.setOrderId(orderId);
        auditLog.setPreviousStatus(previousStatus);
        auditLog.setNewStatus(newStatus);
        auditLog.setDetails(details);
        auditLog.setEventDate(LocalDateTime.now());

        auditLogRepository.save(auditLog);

        String message = String.format("ORDER_STATUS_CHANGE | OrderId: %d | %s -> %s",
                orderId, previousStatus, newStatus);
        logger.info(message);
    }

    /**
     * Log admin action
     */
    public void logAdminAction(String adminEmail, String action, String targetResource, String details) {
        String message = String.format("ADMIN_ACTION | Admin: %s | Action: %s | Target: %s | Details: %s",
                adminEmail, action, targetResource, details);
        securityLogger.info(message);
        logger.info(message);
    }

    /**
     * Log rate limit exceeded
     */
    public void logRateLimitExceeded(String ipAddress, String endpoint) {
        String message = String.format("RATE_LIMIT_EXCEEDED | IP: %s | Endpoint: %s", ipAddress, endpoint);
        securityLogger.warn(message);
        logger.warn(message);
    }

    /**
     * Log file upload
     */
    public void logFileUpload(String userId, String filename, String contentType, long size) {
        String message = String.format("FILE_UPLOAD | User: %s | File: %s | Type: %s | Size: %d bytes",
                userId, filename, contentType, size);
        logger.info(message);
    }

    /**
     * Log unauthorized access attempt
     */
    public void logUnauthorizedAccess(String ipAddress, String endpoint, String reason) {
        String message = String.format("UNAUTHORIZED_ACCESS | IP: %s | Endpoint: %s | Reason: %s",
                ipAddress, endpoint, reason);
        securityLogger.error(message);
        logger.error(message);
    }
}
