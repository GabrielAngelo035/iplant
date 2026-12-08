package online.iplanterp.plant.domain.ClienteAulaComprovante;

import com.fasterxml.jackson.annotation.JsonBackReference;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import online.iplanterp.plant.domain.comprovante.ComprovanteAula;
import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.domain.software.Aula;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
@Table(name = "cliente_aula_comprovante")
public class ClienteAulaComprovante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "cliente_id")
    @JsonBackReference
    private DadosCliente cliente;

    @ManyToOne
    @JoinColumn(name = "aula_id")
    @JsonBackReference
    private Aula aula;

    @ManyToOne
    @JoinColumn(name = "comprovante_id")
    @JsonBackReference
    private ComprovanteAula comprovanteAula;
}
