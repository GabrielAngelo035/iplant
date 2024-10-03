package online.iplanterp.plant.DTO;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ClienteAulaComprovanteDTO {

    private Long id;
    private Long clienteId;
    private Long aulaId;
    private Long comprovanteAulaId;
}

