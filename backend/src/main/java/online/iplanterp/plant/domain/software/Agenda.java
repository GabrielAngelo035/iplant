package online.iplanterp.plant.domain.software;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import online.iplanterp.plant.domain.dadosCliente.DadosCliente;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
@Getter
@Setter
@AllArgsConstructor
@NoArgsConstructor
public class Agenda {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private LocalDateTime dataAula;
    private String observacao;
    private String idimplantador;
    private boolean feito;

    @ManyToOne
    private Aula aula;

    @ManyToOne
    private DadosCliente cliente;
}
