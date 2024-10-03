package online.iplanterp.plant.controllers;

import online.iplanterp.plant.domain.user.AuthenticationDTO;
import online.iplanterp.plant.domain.user.LoginResponseDTO;
import online.iplanterp.plant.domain.user.RegisterDTO;
import online.iplanterp.plant.domain.user.User;
import online.iplanterp.plant.security.TokenService;
import online.iplanterp.plant.repositories.UserRepository;

import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("auth")
public class AuthenticationController {
    @Autowired
    private AuthenticationManager authenticationManager;
    @Autowired
    private UserRepository repository;
    @Autowired
    private TokenService tokenService;

    @PostMapping("/login")
    public ResponseEntity login(@RequestBody @Valid AuthenticationDTO data){
        var usernamePassword = new UsernamePasswordAuthenticationToken(data.login(), data.password());
        var auth = this.authenticationManager.authenticate(usernamePassword);
        var token = tokenService.generateToken((User) auth.getPrincipal());
        User user = this.repository.findByLogin(data.login());
        return ResponseEntity.ok(new LoginResponseDTO(token, repository.findByLogin(data.login()).getId(), String.valueOf(user.isRole()),repository.findByLogin(data.login()).getId()));
    }



    @PostMapping("/register")
    public ResponseEntity register(@RequestBody @Valid RegisterDTO data){
        if(this.repository.findByLogin(data.login()) != null) return ResponseEntity.badRequest().build();

        String encryptedPassword = new BCryptPasswordEncoder().encode(data.password());
        User newUser= new User(data.login(),encryptedPassword,data.role());
        this.repository.save(newUser);
        return ResponseEntity.ok().build();
    }

    @GetMapping("/userid")
    public ResponseEntity<String> getUserIdByLogin(@RequestParam String login) {
        User user = this.repository.findByLogin(login);
        if (user == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(user.getId());
    }
}