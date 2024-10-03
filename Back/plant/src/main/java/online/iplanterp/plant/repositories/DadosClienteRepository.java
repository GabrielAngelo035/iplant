package online.iplanterp.plant.repositories;

import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.domain.user.UserRole;
import org.springframework.data.domain.Page;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;
import org.springframework.data.domain.Pageable;

import java.util.List;


@Repository
public interface DadosClienteRepository extends JpaRepository<DadosCliente, Long> {
    Page<DadosCliente> findByNameContaining(String nome, Pageable pageable);

    @Query(value = "SELECT aulas_id FROM cliente_aula_comprovante WHERE clientes_id = :clientes_id",
            countQuery = "SELECT count(*) FROM cliente_aula WHERE clientes_id = :clientes_id",
            nativeQuery = true)
    List<Long> findAulasCliente(@Param("clientes_id") Long clientes_id);

    @Query("SELECT d FROM DadosCliente d WHERE d.idCreator = :idCreator")
    Page<DadosCliente> findAllByCreator(@Param("idCreator") String idCreator, Pageable pageable);

    @Query("SELECT d FROM DadosCliente d WHERE d.idCreator = :idCreator AND LOWER(d.name) LIKE LOWER(CONCAT('%', :name, '%'))")
    Page<DadosCliente> findByNameIdContaining(@Param("name") String name, Pageable pageable, @Param("idCreator") String idCreator);
}

