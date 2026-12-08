package online.iplanterp.plant.services;
import online.iplanterp.plant.domain.software.Aula;
import online.iplanterp.plant.repositories.AulaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class AulaService {

    private final AulaRepository aulaRepository;

    @Autowired
    public AulaService(AulaRepository aulaRepository) {
        this.aulaRepository = aulaRepository;
    }

    public Optional<Aula> findById(Long id) {
        return aulaRepository.findById(id);
    }

    public Optional<Aula> getAulaById(Long id) {
        return aulaRepository.findById(id);
    }

    public Aula createAula(Aula aula) {
        return aulaRepository.save(aula);
    }

    public Optional<Aula> updateAula(Long id, Aula updatedAula) {
        if (!aulaRepository.existsById(id)) {
            return Optional.empty();
        }
        updatedAula.setId(id);
        return Optional.of(aulaRepository.save(updatedAula));
    }

    public boolean deleteAula(Long id) {
        if (!aulaRepository.existsById(id)) {
            return false;
        }
        aulaRepository.deleteById(id);
        return true;
    }

    public List<Aula> getAllAulas() {
        return aulaRepository.findAll();
    }

    public Page<Aula> getAllAulas(Long softwareId, Pageable pageable) {
        return aulaRepository.findBySoftwareId(softwareId, pageable);
    }

    public Page<Aula> searchAulas(Long softwareId, String nome, Pageable pageable) {
        return aulaRepository.findByNomeContainingAndSoftwareId(nome, softwareId, pageable);
    }
}

