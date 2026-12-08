package online.iplanterp.plant.controllers;

import online.iplanterp.plant.domain.software.Aula;
import online.iplanterp.plant.services.AulaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/aulas")
public class AulaController {

    private final AulaService aulaService;

    @Autowired
    public AulaController(AulaService aulaService) {
        this.aulaService = aulaService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<Object> getAulaById(@PathVariable Long id) {
        Optional<Aula> optionalAula = aulaService.getAulaById(id);
        if (optionalAula.isPresent()) {
            Aula aula = optionalAula.get();
            return ResponseEntity.ok(aula);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("")
    public ResponseEntity<Aula> createAula(@RequestBody Aula aula) {
        Aula savedAula = aulaService.createAula(aula);
        return ResponseEntity.status(HttpStatus.CREATED).body(savedAula);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Aula> updateAula(@PathVariable Long id, @RequestBody Aula updatedAula) {
        Optional<Aula> savedAula = aulaService.updateAula(id, updatedAula);
        if (savedAula.isPresent()) {
            return ResponseEntity.ok(savedAula.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAula(@PathVariable Long id) {
        boolean deleted = aulaService.deleteAula(id);
        if (deleted) {
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("")
    public ResponseEntity<List<Aula>> getAllAulas() {
        List<Aula> aulaList = aulaService.getAllAulas();
        return ResponseEntity.ok(aulaList);
    }

    @GetMapping("/paginas")
    public ResponseEntity<Page<Aula>> getAllAulas(
            @RequestParam Long softwareId,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Aula> aulaPage = aulaService.getAllAulas(softwareId, pageable);

        return ResponseEntity.ok(aulaPage);
    }

    @GetMapping("/search")
    public ResponseEntity<Page<Aula>> searchAulas(
            @RequestParam Long softwareId,
            @RequestParam String nome,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size) {
        Pageable pageable = PageRequest.of(page, size);
        Page<Aula> aulaPage = aulaService.searchAulas(softwareId, nome, pageable);

        return ResponseEntity.ok(aulaPage);
    }
}
