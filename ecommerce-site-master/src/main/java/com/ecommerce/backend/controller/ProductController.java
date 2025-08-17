package com.ecommerce.backend.controller;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.ProductRepository;
import com.ecommerce.backend.service.ProductSearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/products")
@CrossOrigin(origins = "*")
@RequiredArgsConstructor
public class ProductController {

    private final ProductRepository productRepository;
    private final ProductSearchService productSearchService;

    // Get all products (paginated from MySQL)
    @GetMapping
    public Page<Product> getAllProducts(@RequestParam(defaultValue = "0") int page,
                                        @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findAll(pageable);
    }

    // Search products (ES → MySQL)
    @GetMapping("/search")
    public List<Product> searchProducts(@RequestParam String keyword) throws IOException {
        List<Long> ids = productSearchService.searchProductIds(keyword);
        return ids.isEmpty() ? List.of() : productRepository.findAllById(ids);
    }

    // Get products by category
    @GetMapping("/category/{id}")
    public Page<Product> getProductsByCategory(@PathVariable Long id,
                                               @RequestParam(defaultValue = "0") int page,
                                               @RequestParam(defaultValue = "3") int size) {
        Pageable pageable = PageRequest.of(page, size);
        return productRepository.findByCategory_Id(id, pageable);
    }
}
