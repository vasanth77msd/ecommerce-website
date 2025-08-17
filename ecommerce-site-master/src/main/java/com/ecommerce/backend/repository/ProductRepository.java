// // backend/src/main/java/com/ecommerce/backend/repository/ProductRepository.java
// package com.ecommerce.backend.repository;

// import com.ecommerce.backend.entity.Product;
// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.Pageable;
// import org.springframework.data.jpa.repository.JpaRepository;
// import org.springframework.data.jpa.repository.Query;

// public interface ProductRepository extends JpaRepository<Product, Long> {
//     Page<Product> findByCategoryId(Long categoryId, Pageable pageable);

//     Page<Product> findByNameContainingIgnoreCase(String name, Pageable pageable);

//     @Query(value = "SELECT * FROM products WHERE MATCH(name, description) AGAINST (?1 IN BOOLEAN MODE)",
//            nativeQuery = true)
//     Page<Product> fullTextSearch(String query, Pageable pageable);
// }

package com.ecommerce.backend.repository;

import com.ecommerce.backend.entity.Product;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;

public interface ProductRepository extends JpaRepository<Product, Long> {

    // Existing method - keep as is
    Page<Product> findByCategory_Id(Long categoryId, Pageable pageable);

    // New method - fetch products with category eagerly to avoid LazyInitializationException
    @Query("SELECT p FROM Product p JOIN FETCH p.category")
    List<Product> findAllWithCategory();
}
