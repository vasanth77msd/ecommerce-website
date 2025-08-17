package com.ecommerce.backend.runner;

import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.repository.ProductRepository;
import com.ecommerce.backend.search.ProductDocument;
import com.ecommerce.backend.service.ProductSearchService;
import lombok.RequiredArgsConstructor;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.util.List;

@Component
@RequiredArgsConstructor
public class ProductSyncRunner implements CommandLineRunner {

    private final ProductRepository productRepository;
    private final ProductSearchService productSearchService;

    @Override
    public void run(String... args) throws IOException {
        System.out.println("⏳ Indexing products into Elasticsearch...");
        List<Product> products = productRepository.findAllWithCategory(); // fetch category in same query

        for (Product product : products) {
            ProductDocument productDoc = new ProductDocument(
                product.getId(),
                product.getName(),
                product.getDescription(),
                product.getPrice(),
                product.getImageUrl(),
                product.getCategory().getName()
            );

            productSearchService.indexProduct(productDoc);
        }

        System.out.println("✅ All products indexed into Elasticsearch with categories.");
    }
}
