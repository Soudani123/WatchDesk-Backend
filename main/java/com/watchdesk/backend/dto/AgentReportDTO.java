package com.watchdesk.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class AgentReportDTO {
    private String machineName;
    private String username;
    private String pcName;
    private String cpuUsage;
    private Long ramUsedMB;
    private Long ramTotalMB;
    private String status;
    private List<DiskInfo> disks;
    private List<IncidentDTO> incidents;

    @Data
    public static class DiskInfo {
        private String name;
        private Integer freeGB;
        private Integer totalGB;
    }

    @Data
    public static class IncidentDTO {
        private String severity;
        private String description;
        private String status;
    }
}