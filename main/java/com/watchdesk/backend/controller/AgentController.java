package com.watchdesk.backend.controller;

import com.watchdesk.backend.dto.AgentReportDTO;
import com.watchdesk.backend.service.AgentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/agent")
public class AgentController {

    @Autowired
    private AgentService agentService;

    @PostMapping("/report")
    public ResponseEntity<?> receiveReport(
            @RequestHeader("X-API-Key") String apiKey,
            @RequestBody AgentReportDTO data) {

        if (!agentService.validateApiKey(apiKey)) {
            return ResponseEntity.status(401).body("Clé API invalide");
        }

        agentService.processReport(data);
        return ResponseEntity.ok().body("OK");
    }
}