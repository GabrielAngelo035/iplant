package online.iplanterp.plant.repositories;

import online.iplanterp.plant.domain.ClienteAulaComprovante.ClienteAulaComprovante;
import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.domain.software.Aula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface ClienteAulaComprovanteRepository extends JpaRepository<ClienteAulaComprovante, Long> {
    List<ClienteAulaComprovante> findByClienteId(Long clienteId);


    @Query("SELECT c FROM ClienteAulaComprovante c WHERE c.cliente.id = :clienteId AND c.aula.id = :aulaId")
    List<ClienteAulaComprovante> findByClienteIdAndAulaId(Long clienteId, Long aulaId);

    boolean existsByClienteAndAula(DadosCliente cliente, Aula aula);


    // Método para buscar todas as relações entre cliente e aula
    List<ClienteAulaComprovante> findAllByClienteIdAndAulaId(Long clienteId, Long aulaId);

}
