package online.iplanterp.plant.repositories;

import online.iplanterp.plant.domain.software.Software;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import java.util.List;

public interface SoftwareRepository extends JpaRepository<Software, Long> {
    @Query(value = "SELECT * FROM software WHERE user_id = :userId", nativeQuery=true)
    List<Software> findByUser_Id(String userId);

    @Query(value = "SELECT * FROM software WHERE user_id = :userId",
            countQuery = "SELECT count(*) FROM software WHERE user_id = :userId",
            nativeQuery = true)
    Page<Software> findByUser_Id(String userId, Pageable pageable);

    @Query(value = "SELECT * FROM software WHERE user_id = :userId AND LOWER(name) LIKE LOWER(CONCAT('%', :name, '%'))",
            countQuery = "SELECT count(*) FROM software WHERE user_id = :userId AND LOWER(name) LIKE LOWER(CONCAT('%', :name, '%'))",
            nativeQuery = true)
    Page<Software> searchByName(@Param("userId") String userId, @Param("name") String name, Pageable pageable);
}
