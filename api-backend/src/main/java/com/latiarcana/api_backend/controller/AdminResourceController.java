package com.latiarcana.api_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import com.latiarcana.api_backend.model.Resource;
import com.latiarcana.api_backend.model.ResourceType;
import com.latiarcana.api_backend.repository.ResourceRepository;
import com.latiarcana.api_backend.service.FileStorageService;
import com.latiarcana.api_backend.service.ResourceService;
import java.util.Map;

@RestController
@RequestMapping("/api/admin/resources")
public class AdminResourceController {

    @Autowired
    private ResourceService resourceService;
    @Autowired
    private FileStorageService fileStorageService;

    @Autowired
    private ResourceRepository resourceRepository;

    @Autowired
    private com.latiarcana.api_backend.repository.UserRepository userRepository;

    /**
     * Listar todos los recursos subidos
     * GET /api/admin/resources
     */
    @GetMapping
    public ResponseEntity<?> getAllResources() {
        try {
            var resources = resourceRepository.findAll();
            return ResponseEntity.ok(resources);
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("message", e.getMessage()));
        }
    }

    @PostMapping("/assign")
    public Resource assignToClient(@RequestBody Resource resource) {
        return resourceService.uploadResource(resource);
    }

    @PostMapping("/upload")
    public ResponseEntity<Resource> uploadFile(
            @RequestParam("file") MultipartFile file,
            @RequestParam("userId") Long userId,
            @RequestParam("title") String title,
            @RequestParam("type") String type) {

        // 1. Guardamos el archivo físico
        String fileName = fileStorageService.save(file);

        // 2. Buscar el usuario
        var user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("Usuario no encontrado"));

        // 3. Creamos el registro en la base de datos
        Resource resource = new Resource();
        resource.setTitle(title);
        resource.setFileUrl("/uploads/" + fileName);
        resource.setType(ResourceType.valueOf(type));
        resource.setUser(user); // ✅ Asignamos el usuario

        return ResponseEntity.ok(resourceRepository.save(resource));
    }
}