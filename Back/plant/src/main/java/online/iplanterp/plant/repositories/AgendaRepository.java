package online.iplanterp.plant.repositories;

import online.iplanterp.plant.domain.software.Agenda;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;


import java.time.LocalDateTime;

public interface AgendaRepository extends JpaRepository<Agenda, Long > {
    Page<Agenda> findByDataAulaBetweenAndIdimplantador(
            LocalDateTime startDate,
            LocalDateTime endDate,
            String idimplantador,
            Pageable pageable
    );
}
