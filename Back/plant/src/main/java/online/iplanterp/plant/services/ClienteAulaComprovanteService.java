package online.iplanterp.plant.services;

import online.iplanterp.plant.domain.ClienteAulaComprovante.ClienteAulaComprovante;
import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.domain.software.Aula;
import online.iplanterp.plant.repositories.ClienteAulaComprovanteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClienteAulaComprovanteService {

    @Autowired
    private ClienteAulaComprovanteRepository repository;

    public List<ClienteAulaComprovante> findAll() {
        return repository.findAll();
    }

    public Optional<ClienteAulaComprovante> findById(Long id) {
        return repository.findById(id);
    }

    public boolean deleteByClientAndAula(Long clienteId, Long aulaId) {
        // Obtém todas as associações com base nos IDs de cliente e aula
        List<ClienteAulaComprovante> associations = repository.findAllByClienteIdAndAulaId(clienteId, aulaId);

        if (!associations.isEmpty()) {
            // Printar os IDs das associações para debug
            associations.forEach(assoc -> System.out.println("ID da associação a ser deletada: " + assoc.getId()));

            // Deleta todas as associações obtidas
            associations.forEach(assoc -> repository.deleteById(assoc.getId()));

            return true;
        }

        // Retorna falso se nenhuma associação for encontrada
        return false;
    }

    public ClienteAulaComprovante save(ClienteAulaComprovante clienteAulaComprovante) {
        return repository.save(clienteAulaComprovante);
    }

    public ClienteAulaComprovante update(Long id, ClienteAulaComprovante updatedEntity) {
        if (repository.existsById(id)) {
            updatedEntity.setId(id);
            return repository.save(updatedEntity);
        } else {
            throw new RuntimeException("Entity not found");
        }
    }

    public void deleteById(Long id) {
        repository.deleteById(id);
    }

    public List<ClienteAulaComprovante> findByClienteId(Long dadosClienteId) {
        return repository.findByClienteId(dadosClienteId);
    }

    public List<ClienteAulaComprovante> findByClienteIdAndAulaId(Long dadosClienteId, Long aulaId) {
        return repository.findByClienteIdAndAulaId(dadosClienteId, aulaId);
    }

    public boolean existsByClienteAndAula(DadosCliente cliente, Aula aula) {
        return repository.existsByClienteAndAula(cliente, aula);
    }

}
