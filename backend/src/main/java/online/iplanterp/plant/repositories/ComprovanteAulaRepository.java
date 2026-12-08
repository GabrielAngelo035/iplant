package online.iplanterp.plant.repositories;

import online.iplanterp.plant.domain.comprovante.ComprovanteAula;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface ComprovanteAulaRepository extends JpaRepository<ComprovanteAula, Long> {

}
