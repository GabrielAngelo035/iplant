package online.iplanterp.plant.domain.dadosCliente;

import com.fasterxml.jackson.annotation.JsonBackReference;
import com.fasterxml.jackson.annotation.JsonIgnore;
import com.fasterxml.jackson.annotation.JsonManagedReference;
import com.fasterxml.jackson.annotation.JsonProperty;
import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import online.iplanterp.plant.domain.ClienteAulaComprovante.ClienteAulaComprovante;
import online.iplanterp.plant.domain.user.User;

import java.util.HashSet;
import java.util.Set;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Entity
public class DadosCliente {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    private String name;
    private String cpfOrCnpj;
    private String estado;
    private String cidade;
    private String rua;
    private String numero;
    private String roleCadastrada;
    private String idCreator;

    @OneToOne
    @JoinColumn(name = "user_id")
    private User user;

    @OneToMany(mappedBy = "cliente")
    @JsonIgnore
    @JsonProperty(access = JsonProperty.Access.WRITE_ONLY)
    private Set<ClienteAulaComprovante> clienteAulaComprovantes = new HashSet<>();

    @Override
    public String toString() {
        return "DadosCliente{" +
                "id=" + id +
                ", name='" + name + '\'' +
                ", cpfOrCnpj='" + cpfOrCnpj + '\'' +
                ", estado='" + estado + '\'' +
                ", cidade='" + cidade + '\'' +
                ", rua='" + rua + '\'' +
                ", numero='" + numero + '\'' +
                ", roleCadastrada='" + roleCadastrada + '\'' +
                ", idCreator='" + idCreator + '\'' +
                ", user=" + user +
                '}';
    }
}
