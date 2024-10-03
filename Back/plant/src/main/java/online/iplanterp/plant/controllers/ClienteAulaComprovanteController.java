package online.iplanterp.plant.controllers;

import online.iplanterp.plant.DTO.AulaComprovanteDTO;
import online.iplanterp.plant.DTO.ClienteAulaComprovanteDTO;
import online.iplanterp.plant.domain.ClienteAulaComprovante.ClienteAulaComprovante;
import online.iplanterp.plant.domain.comprovante.ComprovanteAula;
import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.domain.software.Aula;
import online.iplanterp.plant.services.AulaService;
import online.iplanterp.plant.services.ClienteAulaComprovanteService;
import online.iplanterp.plant.services.ComprovanteAulaService;
import online.iplanterp.plant.services.DadosClienteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/clienteaulacomprovante")
public class ClienteAulaComprovanteController {

    @Autowired
    private ClienteAulaComprovanteService service;

    @Autowired
    private ClienteAulaComprovanteService clienteAulaComprovanteService;

    @Autowired
    private AulaService aulaService;

    @Autowired
    private ComprovanteAulaService comprovanteAulaService;

    @Autowired
    private DadosClienteService dadosClienteService;

    @GetMapping
    public List<ClienteAulaComprovante> findAll() {
        return service.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<ClienteAulaComprovante> findById(@PathVariable Long id) {
        Optional<ClienteAulaComprovante> optionalClienteAulaComprovante = service.findById(id);
        return optionalClienteAulaComprovante.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<ClienteAulaComprovante> save(@RequestBody ClienteAulaComprovante clienteAulaComprovante) {
        ClienteAulaComprovante savedEntity = service.save(clienteAulaComprovante);
        return ResponseEntity.ok(savedEntity);
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClienteAulaComprovante> update(@PathVariable Long id, @RequestBody ClienteAulaComprovante updatedEntity) {
        try {
            ClienteAulaComprovante savedEntity = service.update(id, updatedEntity);
            return ResponseEntity.ok(savedEntity);
        } catch (RuntimeException e) {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteById(@PathVariable Long id) {
        service.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/{dadosClienteId}/aulas/{aulaId}/comprovantes/{comprovanteAulaId}")
    public ResponseEntity<?> addAulaToDadosCliente(
            @PathVariable Long dadosClienteId,
            @PathVariable Long aulaId,
            @PathVariable Long comprovanteAulaId) {

        Optional<DadosCliente> optionalCliente = dadosClienteService.findById(dadosClienteId);
        Optional<Aula> optionalAula = aulaService.findById(aulaId);
        Optional<ComprovanteAula> optionalComprovante = comprovanteAulaService.findById(comprovanteAulaId);

        if (optionalCliente.isPresent() && optionalAula.isPresent() && optionalComprovante.isPresent()) {
            DadosCliente cliente = optionalCliente.get();
            Aula aula = optionalAula.get();
            ComprovanteAula comprovante = optionalComprovante.get();

            // Verifica se já existe uma associação entre o cliente e a aula
            List<ClienteAulaComprovante> clienteAulaComprovantes = clienteAulaComprovanteService.findByClienteIdAndAulaId(dadosClienteId, aulaId);

            ClienteAulaComprovante clienteAulaComprovante;
            if (!clienteAulaComprovantes.isEmpty()) {
                // Se existir, atualizar o comprovante associado
                clienteAulaComprovante = clienteAulaComprovantes.get(0);
                clienteAulaComprovante.setComprovanteAula(comprovante);
            } else {
                // Se não existir, criar uma nova associação
                clienteAulaComprovante = new ClienteAulaComprovante();
                clienteAulaComprovante.setCliente(cliente);
                clienteAulaComprovante.setAula(aula);
                clienteAulaComprovante.setComprovanteAula(comprovante);
            }

            // Salva a associação (seja um update ou uma nova criação)
            clienteAulaComprovanteService.save(clienteAulaComprovante);

            return ResponseEntity.ok(clienteAulaComprovante);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping("/{dadosClienteId}/aulas/{aulaId}")
    public ResponseEntity<?> addAulaToDadosCliente(
            @PathVariable Long dadosClienteId,
            @PathVariable Long aulaId) {
        Optional<DadosCliente> optionalCliente = dadosClienteService.findById(dadosClienteId);
        Optional<Aula> optionalAula = aulaService.findById(aulaId);

        if (optionalCliente.isPresent() && optionalAula.isPresent()) {
            DadosCliente cliente = optionalCliente.get();
            Aula aula = optionalAula.get();

            // Verifica se já existe uma associação entre o cliente e a aula
            boolean exists = clienteAulaComprovanteService.existsByClienteAndAula(cliente, aula);

            if (exists) {
                return ResponseEntity.status(HttpStatus.CONFLICT)
                        .body("Associação já existente entre o cliente e a aula.");
            }

            // Criar uma nova instância de ClienteAulaComprovante
            ClienteAulaComprovante clienteAulaComprovante = new ClienteAulaComprovante();
            clienteAulaComprovante.setCliente(cliente);
            clienteAulaComprovante.setAula(aula);

            // Salva a nova associação
            clienteAulaComprovanteService.save(clienteAulaComprovante);

            return ResponseEntity.ok(clienteAulaComprovante);
        } else {
            return ResponseEntity.notFound().build();
        }
    }


    @GetMapping("/cliente/{dadosClienteId}/aulas-comprovantes")
    public ResponseEntity<?> getAulasAndComprovantesByClienteId(@PathVariable Long dadosClienteId) {
        Optional<DadosCliente> optionalCliente = dadosClienteService.findById(dadosClienteId);

        if (optionalCliente.isPresent()) {
            List<ClienteAulaComprovante> clienteAulaComprovantes = clienteAulaComprovanteService.findByClienteId(dadosClienteId);

            // Mapeando os IDs de Aula e Comprovante para um DTO
            List<AulaComprovanteDTO> result = clienteAulaComprovantes.stream().map(cac ->
                            new AulaComprovanteDTO(cac.getAula().getId(), cac.getComprovanteAula() != null ? cac.getComprovanteAula().getId() : null))
                    .toList();

            return ResponseEntity.ok(result);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @GetMapping("/buscacomprovante/{dadosClienteId}/aulas/{aulaId}")
    public ResponseEntity<ClienteAulaComprovanteDTO> findComprovanteByClienteAndAula(
            @PathVariable Long dadosClienteId, @PathVariable Long aulaId) {

        Optional<DadosCliente> optionalCliente = dadosClienteService.findById(dadosClienteId);

        // Print the fields of DadosCliente if present
        if (optionalCliente.isPresent()) {
            DadosCliente cliente = optionalCliente.get();
            System.out.println("Dados do Cliente: " + cliente);

            List<ClienteAulaComprovante> clienteAulaComprovantes = clienteAulaComprovanteService.findByClienteIdAndAulaId(dadosClienteId, aulaId);

            // Verifica se existe pelo menos um resultado e retorna o DTO do comprovante
            if (!clienteAulaComprovantes.isEmpty()) {
                ClienteAulaComprovante cac = clienteAulaComprovantes.get(0);

                ClienteAulaComprovanteDTO dto = new ClienteAulaComprovanteDTO(
                        cac.getId(),
                        (cac.getCliente() != null) ? cac.getCliente().getId() : null,
                        (cac.getAula() != null) ? cac.getAula().getId() : null,
                        (cac.getComprovanteAula() != null) ? cac.getComprovanteAula().getId() : null
                );

                return ResponseEntity.ok(dto);
            }
            return ResponseEntity.notFound().build();
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/deleteassossiation/{dadosClienteId}/aulas/{aulaId}")
    public ResponseEntity<Void> deleteAulaToDadosCliente(
            @PathVariable Long dadosClienteId,
            @PathVariable Long aulaId) {

        // Tenta deletar a relação entre cliente e aula
        boolean isDeleted = clienteAulaComprovanteService.deleteByClientAndAula(dadosClienteId, aulaId);

        // Se a relação foi deletada, retorna No Content (204)
        if (isDeleted) {
            return ResponseEntity.noContent().build();
        }

        // Se a relação não foi encontrada, retorna Not Found (404)
        return ResponseEntity.notFound().build();
    }



}