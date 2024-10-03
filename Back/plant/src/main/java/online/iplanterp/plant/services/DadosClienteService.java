package online.iplanterp.plant.services;

import online.iplanterp.plant.domain.ClienteAulaComprovante.ClienteAulaComprovante;
import online.iplanterp.plant.domain.dadosCliente.DadosCliente;
import online.iplanterp.plant.domain.software.Aula;
import online.iplanterp.plant.domain.comprovante.ComprovanteAula;
import online.iplanterp.plant.repositories.ClienteAulaComprovanteRepository;
import online.iplanterp.plant.repositories.DadosClienteRepository;
import online.iplanterp.plant.repositories.AulaRepository;
import online.iplanterp.plant.repositories.ComprovanteAulaRepository;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class DadosClienteService {

    @Autowired
    private DadosClienteRepository dadosClienteRepository;

    @Autowired
    private AulaRepository aulaRepository;

    @Autowired
    private ComprovanteAulaRepository comprovanteAulaRepository;

    @Autowired
    private ClienteAulaComprovanteRepository clienteAulaComprovanteRepository;

    public List<Long> findAulasCliente(Long clientes_id){
        return dadosClienteRepository.findAulasCliente(clientes_id);
    }

    public Optional<DadosCliente> findById(Long id) {
        return dadosClienteRepository.findById(id);
    }

    public DadosCliente save(DadosCliente dadosCliente) {
        return dadosClienteRepository.save(dadosCliente);
    }

    public DadosCliente update(Long id, DadosCliente updatedDadosCliente) {
        Optional<DadosCliente> existingDadosClienteOpt = dadosClienteRepository.findById(id);

        if (existingDadosClienteOpt.isPresent()) {
            DadosCliente existingDadosCliente = existingDadosClienteOpt.get();

            // Atualizando os campos necessários
            existingDadosCliente.setName(updatedDadosCliente.getName());
            existingDadosCliente.setCpfOrCnpj(updatedDadosCliente.getCpfOrCnpj());
            existingDadosCliente.setEstado(updatedDadosCliente.getEstado());
            existingDadosCliente.setCidade(updatedDadosCliente.getCidade());
            existingDadosCliente.setRua(updatedDadosCliente.getRua());
            existingDadosCliente.setNumero(updatedDadosCliente.getNumero());
            existingDadosCliente.setUser(updatedDadosCliente.getUser());

            // Salvando as alterações
            return dadosClienteRepository.save(existingDadosCliente);
        } else {
            throw new RuntimeException("DadosCliente not found");
        }
    }

    public void deleteById(Long id) {
        dadosClienteRepository.deleteById(id);
    }

    public void adicionarAula(Long dadosClienteId, Long aulaId, Long comprovanteAulaId) {
        Optional<DadosCliente> dadosClienteOpt = dadosClienteRepository.findById(dadosClienteId);
        Optional<Aula> aulaOpt = aulaRepository.findById(aulaId);
        Optional<ComprovanteAula> comprovanteAulaOpt = comprovanteAulaRepository.findById(comprovanteAulaId);

        if (dadosClienteOpt.isPresent() && aulaOpt.isPresent() && comprovanteAulaOpt.isPresent()) {
            DadosCliente dadosCliente = dadosClienteOpt.get();
            Aula aula = aulaOpt.get();
            ComprovanteAula comprovanteAula = comprovanteAulaOpt.get();

            ClienteAulaComprovante clienteAulaComprovante = new ClienteAulaComprovante();
            clienteAulaComprovante.setCliente(dadosCliente);
            clienteAulaComprovante.setAula(aula);
            clienteAulaComprovante.setComprovanteAula(comprovanteAula);

            clienteAulaComprovanteRepository.save(clienteAulaComprovante);
        } else {
            throw new RuntimeException("DadosCliente, Aula or ComprovanteAula not found");
        }
    }

    public Page<DadosCliente> searchByName(String name, Pageable pageable) {
        return dadosClienteRepository.findByNameContaining(name, pageable);
    }

    public Page<DadosCliente> searchBynameId(String name, Pageable pageable, String idCreator){
        return dadosClienteRepository.findByNameIdContaining(name, pageable, idCreator);
    }


    public Page<DadosCliente> findAll(Pageable pageable) {
        return dadosClienteRepository.findAll(pageable);
    }

    public List<DadosCliente> findAll() {
        return dadosClienteRepository.findAll();
    }

    public Page<DadosCliente> findAll(Pageable pageable, String idCreator) {
      return dadosClienteRepository.findAllByCreator( idCreator,pageable);
   }
}
