package online.iplanterp.plant.repositories;

import online.iplanterp.plant.domain.software.Aula;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

public interface AulaRepository extends JpaRepository<Aula, Long> {
    Page<Aula> findBySoftwareId(Long softwareId, Pageable pageable);
    Page<Aula> findByNomeContainingAndSoftwareId(String nome, Long softwareId, Pageable pageable);
}
