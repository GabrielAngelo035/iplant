package online.iplanterp.plant.services;

import online.iplanterp.plant.domain.software.Agenda;
import online.iplanterp.plant.repositories.AgendaRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;


import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class AgendaService {
    @Autowired
    private AgendaRepository agendaRepository;

    public List<Agenda> findAll() {
        return agendaRepository.findAll();
    }

    public Optional<Agenda> findById(Long id) {
        return agendaRepository.findById(id);
    }

    public Agenda save(Agenda agenda) {
        return agendaRepository.save(agenda);
    }

    public void deleteById(Long id) {
        agendaRepository.deleteById(id);
    }

    public Agenda update(Long id, Agenda agendaDetails) {
        Agenda existingAgenda = findById(id)
                .orElseThrow(() -> new RuntimeException("Agenda não encontrada"));

        // Verifique e atualize apenas os campos fornecidos
        if (agendaDetails.getDataAula() != null) {
            existingAgenda.setDataAula(agendaDetails.getDataAula());
        }
        if (agendaDetails.getObservacao() != null) {
            existingAgenda.setObservacao(agendaDetails.getObservacao());
        }
        if (agendaDetails.getAula() != null) {
            existingAgenda.setAula(agendaDetails.getAula());
        }
        // Atualiza o status "feito"
        existingAgenda.setFeito(agendaDetails.isFeito());

        return save(existingAgenda);
    }

    public Page<Agenda> findByDateRangeAndIdimplantador(LocalDateTime startDate, LocalDateTime endDate, String idimplantador, Pageable pageable) {
        return agendaRepository.findByDataAulaBetweenAndIdimplantador(startDate, endDate, idimplantador, pageable);
    }
}
