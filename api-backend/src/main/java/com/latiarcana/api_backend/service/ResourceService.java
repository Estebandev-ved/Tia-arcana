package com.latiarcana.api_backend.service;

import com.latiarcana.api_backend.model.Resource;
import com.latiarcana.api_backend.repository.ResourceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ResourceService {

    @Autowired
    private ResourceRepository repository;

    // Obtener recursos privados de un usuario específico
    public List<Resource> getMyResources(Long userId) {
        return repository.findByUserId(userId);
    }

    // Método para que la Tía Ash suba un nuevo recurso a un cliente
    public Resource uploadResource(Resource resource) {
        resource.setUploadDate(java.time.LocalDateTime.now());
        return repository.save(resource);
    }
}