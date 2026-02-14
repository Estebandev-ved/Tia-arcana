package com.latiarcana.api_backend.controller;

import com.latiarcana.api_backend.model.Resource;
import com.latiarcana.api_backend.service.ResourceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/my-area")
public class PrivateAreaController {

    @Autowired
    private ResourceService resourceService;

    // El cliente ve sus archivos (Se identifica por su ID de usuario tras el login)
    @GetMapping("/resources/{userId}")
    public List<Resource> getResources(@PathVariable Long userId) {
        return resourceService.getMyResources(userId);
    }
}