package online.iplanterp.plant.controllers;

import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.services.AulaService;
import online.iplanterp.plant.services.ClienteAulaComprovanteService;
import online.iplanterp.plant.services.ComprovanteAulaService;
import online.iplanterp.plant.services.DadosClienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Optional;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/dadosclientes")
public class DadosClienteController {

    @Autowired
    private DadosClienteService dadosClienteService;

    @Autowired
    private ClienteAulaComprovanteService clienteAulaComprovanteService;

    @Autowired
    private AulaService aulaService;

    @Autowired
    private ComprovanteAulaService comprovanteAulaService;

    @GetMapping
    public List<DadosCliente> findAll() {
        return dadosClienteService.findAll();
    }

    @GetMapping("/aulas/{clientes_id}")
    public ResponseEntity<List<Long>> findAulas(@PathVariable Long clientes_id) {
        List<Long> aulas = dadosClienteService.findAulasCliente(clientes_id);
        return ResponseEntity.ok(aulas);
    }

    @GetMapping("/{id}")
    public ResponseEntity<DadosCliente> findById(@PathVariable Long id) {
        Optional<DadosCliente> optionalDadosCliente = dadosClienteService.findById(id);
        if (optionalDadosCliente.isPresent()) {
            DadosCliente dadosCliente = optionalDadosCliente.get();
            return ResponseEntity.ok(dadosCliente);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping(consumes = MediaType.APPLICATION_JSON_VALUE)
    public ResponseEntity<DadosCliente> save(@RequestBody DadosCliente dadosCliente) {
        DadosCliente savedDadosCliente = dadosClienteService.save(dadosCliente);
        return ResponseEntity.ok(savedDadosCliente);
    }

    @PutMapping("/{id}")
    public ResponseEntity<DadosCliente> update(
            @PathVariable Long id,
            @RequestBody DadosCliente updatedDadosCliente) {
        try {
            DadosCliente savedDadosCliente = dadosClienteService.update(id, updatedDadosCliente);
            return ResponseEntity.ok(savedDadosCliente);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteById(@PathVariable Long id) {
        dadosClienteService.deleteById(id);
        return ResponseEntity.noContent().build();
    }


    @GetMapping("/search/{idCreator}")
    public ResponseEntity<Page<DadosCliente>> searchByNameId(
            @RequestParam String name,
            @RequestParam(defaultValue = "0") int page,
            @RequestParam(defaultValue = "10") int size,
            @PathVariable String idCreator) {
        Pageable pageable = PageRequest.of(page, size);
        Page<DadosCliente> dadosClientePage = dadosClienteService.searchBynameId(name, pageable, idCreator) ;

        return ResponseEntity.ok(dadosClientePage);
    }

    @GetMapping("/paginas/{idCreator}")
    public ResponseEntity<Page<DadosCliente>> findAll(
            @PageableDefault(size = 10, sort = "id") Pageable pageable, @PathVariable String idCreator) {
        Page<DadosCliente> dadosClientePage = dadosClienteService.findAll(pageable, idCreator);
        return ResponseEntity.ok(dadosClientePage);
    }


}