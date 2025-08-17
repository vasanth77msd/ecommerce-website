// // backend/src/main/java/com/ecommerce/backend/controller/CategoryController.java
// package com.ecommerce.backend.controller;

// import com.ecommerce.backend.entity.Category;
// import com.ecommerce.backend.repository.CategoryRepository;
// import org.springframework.data.domain.Page;
// import org.springframework.data.domain.PageRequest;
// import org.springframework.data.domain.Pageable;
// import org.springframework.web.bind.annotation.*;

// @RestController
// @RequestMapping("/api/categories")
// @CrossOrigin(origins = "*")
// public class CategoryController {

//     private final CategoryRepository catRepo;

//     public CategoryController(CategoryRepository catRepo) {
//         this.catRepo = catRepo;
//     }

//     @GetMapping
//     public Page<Category> getAll(@RequestParam(defaultValue = "0") int page,
//                                  @RequestParam(defaultValue = "3") int size) {
//         Pageable pageable = PageRequest.of(page, size);
//         return catRepo.findAll(pageable);
//     }
// }


package com.ecommerce.backend.controller;

import com.ecommerce.backend.entity.Category;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.CategoryRepository;
import com.ecommerce.backend.repository.ProductRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/categories")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class CategoryController {

    private final CategoryRepository categoryRepository;
    private final ProductRepository productRepository;

    // Get all categories (paginated)
    @GetMapping
    public Page<Category> getAllCategories(@RequestParam(defaultValue = "0") int page,
                                           @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return categoryRepository.findAll(pageable);
    }

    // Get products in a specific category (paginated)
    @GetMapping("/{id}/products")
    public Page<Product> getProductsByCategory(@PathVariable Long id,
                                               @RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findByCategory_Id(id, pageable);
    }
}
