package online.iplanterp.plant.services;


import online.iplanterp.plant.domain.software.Software;
import online.iplanterp.plant.domain.user.User;
import online.iplanterp.plant.repositories.SoftwareRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class SoftwareService {

    @Autowired
    private SoftwareRepository softwareRepository;


    public List<Software> getAllSoftware(String userid) {
        return softwareRepository.findByUser_Id(userid);
    }

    public Page<Software> getSoftwareByUserIdPaged(String userid, Pageable pageable) {
        return softwareRepository.findByUser_Id(userid, pageable);
    }

    public Page<Software> searchSoftwareByName(String userId, String name, Pageable pageable) {
        return softwareRepository.searchByName(userId, name, pageable);
    }

    public Software getSoftwareById(Long id) {
        Optional<Software> optionalSoftware = softwareRepository.findById(id);
        return optionalSoftware.orElseThrow(() -> new RuntimeException("Software not found"));
    }

    public Software createSoftware(Software software) {
        return softwareRepository.save(software);
    }

    public Software updateSoftware(Long id, Software softwareDetails) {
        Software software = getSoftwareById(id);
        software.setName(softwareDetails.getName());
        software.setDescription(softwareDetails.getDescription());
        software.setUser(softwareDetails.getUser());
        return softwareRepository.save(software);
    }

    public void deleteSoftware(Long id) {
        softwareRepository.deleteById(id);
    }
}