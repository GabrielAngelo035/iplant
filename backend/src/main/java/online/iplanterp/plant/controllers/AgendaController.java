package online.iplanterp.plant.controllers;

import online.iplanterp.plant.domain.software.Agenda;
import online.iplanterp.plant.services.AgendaService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;

import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@CrossOrigin(origins = "*")
@RestController
@RequestMapping("/agendas")
public class AgendaController {
    @Autowired
    private AgendaService agendaService;

    @GetMapping("/{id}")
    public ResponseEntity<Agenda> getAgendaById(@PathVariable Long id) {
        Optional<Agenda> agenda = agendaService.findById(id);

        if (agenda.isPresent()) {
            return ResponseEntity.ok(agenda.get());
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @PostMapping
    public Agenda createAgenda(@RequestBody Agenda agenda) {
        return agendaService.save(agenda);
    }
    // Endpoint para buscar todas as agendas (apenas como referência)
    @GetMapping
    public ResponseEntity<List<Agenda>> getAllAgendas() {
        return ResponseEntity.ok(agendaService.findAll());
    }

    // Endpoint para atualizar o status "feito" de uma agenda
    @PatchMapping("/{id}/feito")
    public ResponseEntity<Agenda> updateFeitoStatus(@PathVariable Long id, @RequestBody Map<String, Boolean> request) {
        Optional<Agenda> optionalAgenda = agendaService.findById(id);
        if (optionalAgenda.isPresent()) {
            Agenda agenda = optionalAgenda.get();
            agenda.setFeito(request.get("feito"));
            Agenda updatedAgenda = agendaService.save(agenda);
            return ResponseEntity.ok(updatedAgenda);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteAgenda(@PathVariable Long id) {
        agendaService.deleteById(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/search")
    public Page<Agenda> getAgendasByDateAndIdimplantador(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE_TIME) LocalDateTime endDate,
            @RequestParam String idimplantador,
            @RequestParam int page,
            @RequestParam int size) {

        Pageable pageable = PageRequest.of(page, size);
        return agendaService.findByDateRangeAndIdimplantador(startDate, endDate, idimplantador, pageable);
    }
}
