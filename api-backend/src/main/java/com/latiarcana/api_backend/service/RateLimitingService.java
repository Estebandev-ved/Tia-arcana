package com.latiarcana.api_backend.service;

import com.github.benmanes.caffeine.cache.Cache;
import com.github.benmanes.caffeine.cache.Caffeine;
import io.github.bucket4j.Bandwidth;
import io.github.bucket4j.Bucket;
import io.github.bucket4j.Refill;
import org.springframework.stereotype.Service;

import java.time.Duration;
import java.util.concurrent.TimeUnit;

/**
 * Rate Limiting Service using Bucket4j algorithm
 * Protects endpoints from abuse and brute force attacks
 */
@Service
public class RateLimitingService {

    // Cache for storing rate limit buckets per IP
    private final Cache<String, Bucket> loginBuckets = Caffeine.newBuilder()
            .expireAfterWrite(1, TimeUnit.HOURS)
            .maximumSize(10000)
            .build();

    private final Cache<String, Bucket> registerBuckets = Caffeine.newBuilder()
            .expireAfterWrite(1, TimeUnit.HOURS)
            .maximumSize(10000)
            .build();

    private final Cache<String, Bucket> generalBuckets = Caffeine.newBuilder()
            .expireAfterWrite(1, TimeUnit.HOURS)
            .maximumSize(10000)
            .build();

    /**
     * Check if login attempt is allowed for given IP
     * Limit: 5 attempts per minute
     */
    public boolean isLoginAllowed(String ipAddress) {
        Bucket bucket = loginBuckets.get(ipAddress, this::createLoginBucket);
        return bucket.tryConsume(1);
    }

    /**
     * Check if registration attempt is allowed for given IP
     * Limit: 3 attempts per hour
     */
    public boolean isRegistrationAllowed(String ipAddress) {
        Bucket bucket = registerBuckets.get(ipAddress, this::createRegisterBucket);
        return bucket.tryConsume(1);
    }

    /**
     * Check if general API request is allowed for given IP
     * Limit: 60 requests per minute
     */
    public boolean isGeneralRequestAllowed(String ipAddress) {
        Bucket bucket = generalBuckets.get(ipAddress, this::createGeneralBucket);
        return bucket.tryConsume(1);
    }

    /**
     * Get remaining tokens for login bucket
     */
    public long getRemainingLoginAttempts(String ipAddress) {
        Bucket bucket = loginBuckets.getIfPresent(ipAddress);
        return bucket != null ? bucket.getAvailableTokens() : 5;
    }

    // Create bucket with 5 tokens, refilling 5 tokens per minute
    private Bucket createLoginBucket(String key) {
        Bandwidth limit = Bandwidth.classic(5, Refill.greedy(5, Duration.ofMinutes(1)));
        return Bucket.builder().addLimit(limit).build();
    }

    // Create bucket with 3 tokens, refilling 3 tokens per hour
    private Bucket createRegisterBucket(String key) {
        Bandwidth limit = Bandwidth.classic(3, Refill.greedy(3, Duration.ofHours(1)));
        return Bucket.builder().addLimit(limit).build();
    }

    // Create bucket with 60 tokens, refilling 60 tokens per minute
    private Bucket createGeneralBucket(String key) {
        Bandwidth limit = Bandwidth.classic(60, Refill.greedy(60, Duration.ofMinutes(1)));
        return Bucket.builder().addLimit(limit).build();
    }
}
