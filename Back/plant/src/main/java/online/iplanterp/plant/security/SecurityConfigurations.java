package online.iplanterp.plant.security;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.annotation.web.configuration.EnableWebSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;
import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import java.util.Arrays;

@Configuration // Indica que esta classe é uma configuração do Spring
@EnableWebSecurity // Habilita a segurança web no aplicativo
public class SecurityConfigurations {

    // Injeta o filtro de segurança
    @Autowired
    SecurityFilter securityFilter;

    // Injeta a origem de configuração CORS
    @Autowired
    CorsConfigurationSource corsConfigurationSource;

    // Configura o filtro de segurança para o aplicativo
    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity httpSecurity) throws Exception {
        httpSecurity
                // Configura o filtro CORS
                .cors(cors -> cors.configurationSource(corsConfigurationSource))
                // Desabilita a proteção CSRF
                .csrf(csrf -> csrf.disable())
                // Configura a política de gerenciamento de sessão como STATELESS
                .sessionManagement(session -> session.sessionCreationPolicy(SessionCreationPolicy.STATELESS))
                // Configura a autorização para requisições HTTP
                .authorizeHttpRequests(authorize -> authorize
                        // Permite acesso livre aos endpoints de login e registro
                        .requestMatchers(HttpMethod.POST, "/auth/login").permitAll()
                        .requestMatchers(HttpMethod.POST, "/auth/register").permitAll()
                        .requestMatchers(HttpMethod.POST,"/aulas").hasRole("ADMIN")
                        .requestMatchers(HttpMethod.POST,"/software").hasRole("ADMIN")
                        // Exige autenticação para qualquer outra requisição
                        .anyRequest().authenticated()
                )
                // Adiciona o filtro de segurança antes do filtro padrão de autenticação de usuário e senha
                .addFilterBefore(securityFilter, UsernamePasswordAuthenticationFilter.class)
        ;
        return httpSecurity.build();
    }

    // Configura a origem de configuração CORS
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {
        CorsConfiguration configuration = new CorsConfiguration();
        configuration.setAllowedOrigins(Arrays.asList("*")); // Permite solicitações de qualquer origem
        configuration.setAllowedMethods(Arrays.asList("GET", "POST", "PUT", "DELETE")); // Permite métodos HTTP específicos
        configuration.setAllowedHeaders(Arrays.asList("Authorization", "Content-Type")); // Permite headers específicos
        configuration.setExposedHeaders(Arrays.asList("Authorization")); // Exponha cabeçalhos específicos
        UrlBasedCorsConfigurationSource source = new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration("/**", configuration); // Registra a configuração CORS para todos os caminhos
        return source;
    }


    // Configura o gerenciador de autenticação
    @Bean
    public AuthenticationManager authenticationManager(AuthenticationConfiguration authenticationConfiguration) throws Exception {
        return authenticationConfiguration.getAuthenticationManager();
    }

    // Configura o codificador de senha
    @Bean
    public PasswordEncoder passwordEncoder(){
        return new BCryptPasswordEncoder();
    }
}