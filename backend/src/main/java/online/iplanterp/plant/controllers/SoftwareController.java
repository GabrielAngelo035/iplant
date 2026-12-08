package online.iplanterp.plant.controllers;


import online.iplanterp.plant.domain.software.Software;
import online.iplanterp.plant.services.SoftwareService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "*")
@RequestMapping("/software")
public class SoftwareController {

    @Autowired
    private SoftwareService softwareService;

    @GetMapping("/finduser/{userid}")
    public List<Software> getAllSoftware(@PathVariable String userid){
        return softwareService.getAllSoftware(userid);
    }

    @GetMapping("/finduser/{userid}/paged")
    public ResponseEntity<Page<Software>> getSoftwareByUserIdPaged(@PathVariable String userid, Pageable pageable) {
        Page<Software> softwares = softwareService.getSoftwareByUserIdPaged(userid, pageable);
        return ResponseEntity.ok(softwares);
    }

    @GetMapping("/finduser/{userid}/search")
    public ResponseEntity<Page<Software>> searchSoftwareByName(
            @PathVariable String userid,
            @RequestParam String name,
            Pageable pageable) {
        Page<Software> softwares = softwareService.searchSoftwareByName(userid, name, pageable);
        return ResponseEntity.ok(softwares);
    }

    @GetMapping("/{id}")
    public ResponseEntity<Software> getSoftwareById(@PathVariable Long id) {
        Software software = softwareService.getSoftwareById(id);
        return ResponseEntity.ok(software);
    }

    @PostMapping
    public Software createSoftware(@RequestBody Software software) {
        return softwareService.createSoftware(software);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Software> updateSoftware(@PathVariable Long id, @RequestBody Software softwareDetails) {
        Software updatedSoftware = softwareService.updateSoftware(id, softwareDetails);
        return ResponseEntity.ok(updatedSoftware);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteSoftware(@PathVariable Long id) {
        softwareService.deleteSoftware(id);
        return ResponseEntity.noContent().build();
    }
}