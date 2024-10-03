package online.iplanterp.plant.controllers;


import online.iplanterp.plant.domain.comprovante.ComprovanteAula;
import online.iplanterp.plant.services.AulaService;
import online.iplanterp.plant.services.ClienteAulaComprovanteService;
import online.iplanterp.plant.services.ComprovanteAulaService;
import online.iplanterp.plant.services.DadosClienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/comprovantes")
public class ComprovanteAulaController {

    @Autowired
    private ComprovanteAulaService service;

    @Autowired
    private ClienteAulaComprovanteService clienteAulaComprovanteService;

    @Autowired
    private AulaService aulaService;

    @Autowired
    private ComprovanteAulaService comprovanteAulaService;

    @Autowired
    private DadosClienteService dadosClienteService;

    @GetMapping
    public List<ComprovanteAula> getAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ComprovanteAula> getById(@PathVariable Long id) {
        Optional<ComprovanteAula> comprovanteAula = service.findById(id);
        return comprovanteAula.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ComprovanteAula> create(@RequestBody ComprovanteAula comprovanteAula) {
        ComprovanteAula comprovanteAulasaved = service.save(comprovanteAula);
        return ResponseEntity.ok(comprovanteAulasaved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ComprovanteAula> update(@PathVariable Long id, @RequestBody ComprovanteAula comprovanteAula) {
        Optional<ComprovanteAula> existingComprovante = service.findById(id);
        if (existingComprovante.isPresent()) {
            comprovanteAula.setId(id);
            return ResponseEntity.ok(service.save(comprovanteAula));
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        if (service.findById(id).isPresent()) {
            service.deleteById(id);
            return ResponseEntity.noContent().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

}