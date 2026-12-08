package online.iplanterp.plant.services;
import online.iplanterp.plant.domain.comprovante.ComprovanteAula;
import online.iplanterp.plant.repositories.ComprovanteAulaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ComprovanteAulaService {

    @Autowired
    private ComprovanteAulaRepository repository;

    public List<ComprovanteAula> findAll() {
        return repository.findAll();
    }

    public Optional<ComprovanteAula> findById(Long id) {
        return repository.findById(id);
    }

    public ComprovanteAula save(ComprovanteAula comprovanteAula) {
        return repository.save(comprovanteAula);
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }
}

