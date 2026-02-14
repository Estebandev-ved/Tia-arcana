package com.latiarcana.api_backend.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.util.StringUtils;
import org.springframework.web.multipart.MultipartFile;

import jakarta.annotation.PostConstruct;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.nio.file.StandardCopyOption;
import java.util.Arrays;
import java.util.List;

@Service
public class FileStorageService {

    @Value("${storage.location:uploads}")
    private String storageLocation;

    private Path root;

    // Whitelist of allowed file extensions
    private static final List<String> ALLOWED_EXTENSIONS = Arrays.asList(
            "pdf", "mp4", "mp3", "zip", "jpg", "jpeg", "png", "gif");

    // Maximum file size: 10MB (can be overridden by
    // spring.servlet.multipart.max-file-size)
    private static final long MAX_FILE_SIZE = 10 * 1024 * 1024;

    @PostConstruct
    public void init() {
        this.root = Paths.get(storageLocation);
        try {
            if (!Files.exists(root)) {
                Files.createDirectories(root);
            }
        } catch (IOException e) {
            throw new RuntimeException("No se pudo inicializar la carpeta de almacenamiento");
        }
    }

    public String save(MultipartFile file) {
        // Validate file is not empty
        if (file.isEmpty()) {
            throw new IllegalArgumentException("El archivo está vacío");
        }

        // Validate file size (additional check beyond Spring's max-file-size)
        if (file.getSize() > MAX_FILE_SIZE) {
            throw new IllegalArgumentException("El archivo excede el tamaño máximo permitido (10MB)");
        }

        // Get and sanitize original filename
        String originalFilename = StringUtils.cleanPath(file.getOriginalFilename());

        // Validate filename is not malicious (path traversal attack prevention)
        if (originalFilename.contains("..")) {
            throw new IllegalArgumentException("El nombre del archivo contiene una secuencia de ruta inválida");
        }

        // Validate file extension
        String extension = getFileExtension(originalFilename);
        if (!isAllowedExtension(extension)) {
            throw new IllegalArgumentException(
                    "Tipo de archivo no permitido. Extensiones permitidas: " + String.join(", ", ALLOWED_EXTENSIONS));
        }

        try {
            // Generate unique filename to prevent duplicates
            String fileName = System.currentTimeMillis() + "_" + sanitizeFilename(originalFilename);
            Path targetLocation = this.root.resolve(fileName);

            // Copy file to destination, replacing existing if needed
            Files.copy(file.getInputStream(), targetLocation, StandardCopyOption.REPLACE_EXISTING);

            return fileName; // Return filename to save in DB
        } catch (IOException e) {
            throw new RuntimeException("Error al guardar el archivo: " + e.getMessage());
        }
    }

    /**
     * Extract file extension from filename
     */
    private String getFileExtension(String filename) {
        if (filename == null || !filename.contains(".")) {
            return "";
        }
        return filename.substring(filename.lastIndexOf(".") + 1).toLowerCase();
    }

    /**
     * Check if file extension is in whitelist
     */
    private boolean isAllowedExtension(String extension) {
        return ALLOWED_EXTENSIONS.contains(extension.toLowerCase());
    }

    /**
     * Sanitize filename to remove potentially dangerous characters
     */
    private String sanitizeFilename(String filename) {
        // Remove any characters that aren't alphanumeric, dots, underscores, or hyphens
        return filename.replaceAll("[^a-zA-Z0-9._-]", "_");
    }
}
