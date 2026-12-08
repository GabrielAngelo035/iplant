package online.iplanterp.plant.DTO;

public class AulaComprovanteDTO {
    private Long aulaId;
    private Long comprovanteId;

    public AulaComprovanteDTO(Long aulaId, Long comprovanteId) {
        this.aulaId = aulaId;
        this.comprovanteId = comprovanteId;
    }

    public Long getAulaId() {
        return aulaId;
    }

    public void setAulaId(Long aulaId) {
        this.aulaId = aulaId;
    }

    public Long getComprovanteId() {
        return comprovanteId;
    }

    public void setComprovanteId(Long comprovanteId) {
        this.comprovanteId = comprovanteId;
    }
}

