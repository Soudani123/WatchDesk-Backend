package com.watchdesk.backend.controller;

import com.watchdesk.backend.model.Incident;
import com.watchdesk.backend.repository.IncidentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/incidents")
@CrossOrigin("*")
public class IncidentController {
    @Autowired
    private IncidentRepository incidentRepo;

    @GetMapping
    public List<Incident> getAll() {
        return incidentRepo.findAllByOrderByCreatedAtDesc();
    }
}