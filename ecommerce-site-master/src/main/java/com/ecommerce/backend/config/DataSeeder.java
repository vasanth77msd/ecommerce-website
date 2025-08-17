// // backend/src/main/java/com/ecommerce/backend/config/DataSeeder.java
// package com.ecommerce.backend.config;

// import com.ecommerce.backend.entity.Category;
// import com.ecommerce.backend.entity.Product;
// import com.ecommerce.backend.entity.User;
// import com.ecommerce.backend.repository.CategoryRepository;
// import com.ecommerce.backend.repository.ProductRepository;
// import com.ecommerce.backend.repository.UserRepository;
// import com.ecommerce.backend.util.PasswordUtil;
// import com.fasterxml.jackson.core.type.TypeReference;
// import com.fasterxml.jackson.databind.ObjectMapper;
// import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
// import jakarta.annotation.PostConstruct;
// import org.springframework.core.io.ClassPathResource;
// import org.springframework.stereotype.Component;

// import java.io.InputStream;
// import java.util.*;
// import java.util.stream.Collectors;

// @Component
// public class DataSeeder {

//     private final CategoryRepository categoryRepo;
//     private final ProductRepository productRepo;
//     private final UserRepository userRepo;
//     private final PasswordUtil passwordUtil;

//     public DataSeeder(CategoryRepository categoryRepo,
//                       ProductRepository productRepo,
//                       UserRepository userRepo,
//                       PasswordUtil passwordUtil) {
//         this.categoryRepo = categoryRepo;
//         this.productRepo = productRepo;
//         this.userRepo = userRepo;
//         this.passwordUtil = passwordUtil;
//     }

//     @PostConstruct
//     public void seed() {
//         seedUsersIfMissing();
//         seedCategoriesIfMissing();
//         seedProductsIfMissing();
//     }

//     private void seedUsersIfMissing() {
//         if (userRepo.count() == 0) {
//             User admin = new User();
//             admin.setFirstName("Admin");
//             admin.setLastName("User");
//             admin.setEmail("admin@example.com");
//             String salt = passwordUtil.generateSalt();
//             String hash = passwordUtil.hash("password", salt);
//             admin.setSalt(salt);
//             admin.setPasswordHash(hash);
//             admin.setRole("ADMIN");
//             userRepo.save(admin);
//             System.out.println("✅ Seeded admin user.");
//         }
//     }

//     private void seedCategoriesIfMissing() {
//         if (categoryRepo.count() == 0) {
//             try {
//                 ObjectMapper mapper = new ObjectMapper();
//                 mapper.registerModule(new JavaTimeModule());
//                 InputStream inputStream = new ClassPathResource("db.json").getInputStream();
//                 Map<String, Object> db = mapper.readValue(inputStream, new TypeReference<>() {});

//                 List<Category> categories = mapper.convertValue(db.get("categories"), new TypeReference<List<Category>>() {});
//                 categories.forEach(c -> c.setId(null)); // allow generation
//                 categoryRepo.saveAll(categories);
//                 System.out.println("✅ Seeded categories from JSON.");
//             } catch (Exception e) {
//                 throw new RuntimeException("Failed to seed categories", e);
//             }
//         }
//     }

//     private void seedProductsIfMissing() {
//         if (productRepo.count() > 0) {
//             System.out.println("✅ Products already exist; skipping product seeding.");
//             return;
//         }

//         try {
//             ObjectMapper mapper = new ObjectMapper();
//             mapper.registerModule(new JavaTimeModule());
//             InputStream inputStream = new ClassPathResource("db.json").getInputStream();
//             Map<String, Object> db = mapper.readValue(inputStream, new TypeReference<>() {});

//             // Load categories from JSON to extract original mapping (id -> name)
//             List<Category> jsonCategories = mapper.convertValue(db.get("categories"), new TypeReference<List<Category>>() {});

//             // Build name-to-existing-category map (assuming names are stable)
//             List<Category> existingCategories = categoryRepo.findAll();
//             Map<String, Category> nameToCategory = existingCategories.stream()
//                     .collect(Collectors.toMap(Category::getName, c -> c));

//             // Map original JSON category IDs to actual DB IDs via name lookup
//             Map<Long, Long> oldToNewCategoryId = new HashMap<>();
//             for (Category jsonCat : jsonCategories) {
//                 Category matched = nameToCategory.get(jsonCat.getName());
//                 if (matched != null) {
//                     oldToNewCategoryId.put(jsonCat.getId(), matched.getId());
//                 } else {
//                     // Shouldn't happen if categories were seeded from same JSON; fallback: skip
//                     System.err.printf("⚠️ No matching category in DB for JSON category name '%s'%n", jsonCat.getName());
//                 }
//             }

//             // Load products and remap their category IDs
//             List<Product> products = mapper.convertValue(db.get("products"), new TypeReference<List<Product>>() {});
//             for (Product p : products) {
//                 p.setId(null); // new
//                 Long mappedCatId = oldToNewCategoryId.get(p.getCategoryId());
//                 if (mappedCatId == null) {
//                     throw new RuntimeException("Cannot find mapped category for product " + p.getName());
//                 }
//                 Category category = categoryRepo.findById(mappedCatId)
//                         .orElseThrow(() -> new RuntimeException("Category not found with id: " + mappedCatId));
//                 p.setCategory(category);
//             }

//             productRepo.saveAll(products);
//             System.out.println("✅ Seeded products from JSON.");
//         } catch (Exception e) {
//             throw new RuntimeException("Failed to seed products", e);
//         }
//     }
// }


package com.ecommerce.backend.config;

import com.ecommerce.backend.entity.Category;
import com.ecommerce.backend.entity.Product;
import com.ecommerce.backend.entity.User;
import com.ecommerce.backend.repository.CategoryRepository;
import com.ecommerce.backend.repository.ProductRepository;
import com.ecommerce.backend.repository.UserRepository;
import com.ecommerce.backend.util.PasswordUtil;
import com.fasterxml.jackson.core.JsonParser;
import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.*;
import com.fasterxml.jackson.databind.deser.std.StdDeserializer;
import com.fasterxml.jackson.datatype.jsr310.JavaTimeModule;
import jakarta.annotation.PostConstruct;
import jakarta.transaction.Transactional;
import org.springframework.core.io.ClassPathResource;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.io.InputStream;
import java.time.*;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;
import java.util.*;
import java.util.stream.Collectors;

@Component
public class DataSeeder {

    private final CategoryRepository categoryRepo;
    private final ProductRepository productRepo;
    private final UserRepository userRepo;
    private final PasswordUtil passwordUtil;

    private final ObjectMapper mapper;

    public DataSeeder(CategoryRepository categoryRepo,
                      ProductRepository productRepo,
                      UserRepository userRepo,
                      PasswordUtil passwordUtil) {
        this.categoryRepo = categoryRepo;
        this.productRepo = productRepo;
        this.userRepo = userRepo;
        this.passwordUtil = passwordUtil;

        this.mapper = new ObjectMapper();
        JavaTimeModule jt = new JavaTimeModule();
        jt.addDeserializer(LocalDateTime.class, new LenientLocalDateTimeDeserializer());
        this.mapper.registerModule(jt);
        // Optional: ignore unknown props globally (safety)
        this.mapper.configure(DeserializationFeature.FAIL_ON_UNKNOWN_PROPERTIES, false);
    }

    @PostConstruct
    public void seed() {
        seedUsersIfMissing();
        seedCategoriesIfMissing();
        seedProductsIfMissing();
    }

    private void seedUsersIfMissing() {
        if (userRepo.count() == 0) {
            User admin = new User();
            admin.setFirstName("Admin");
            admin.setLastName("User");
            admin.setEmail("admin@example.com");
            String salt = passwordUtil.generateSalt();
            String hash = passwordUtil.hash("password", salt);
            admin.setSalt(salt);
            admin.setPasswordHash(hash);
            admin.setRole("ADMIN");
            userRepo.save(admin);
            System.out.println("✅ Seeded admin user.");
        } else {
            System.out.println("ℹ️ Users already exist; skipping user seeding.");
        }
    }

    @Transactional
    private void seedCategoriesIfMissing() {
        if (categoryRepo.count() == 0) {
            try (InputStream inputStream = new ClassPathResource("db.json").getInputStream()) {
                Map<String, Object> db = mapper.readValue(inputStream, new TypeReference<>() {});

                // Load raw maps to handle renamed fields
                List<Map<String, Object>> rawCategories = mapper.convertValue(db.get("categories"),
                        new TypeReference<List<Map<String, Object>>>() {});

                for (Map<String, Object> catMap : rawCategories) {
                    if (catMap.containsKey("updatedDate") && !catMap.containsKey("updatedAt")) {
                        catMap.put("updatedAt", catMap.get("updatedDate"));
                        catMap.remove("updatedDate");
                    }
                }

                List<Category> categories = mapper.convertValue(rawCategories, new TypeReference<List<Category>>() {});
                categories.forEach(c -> c.setId(null)); // ensure new auto-generated IDs
                categoryRepo.saveAll(categories);
                System.out.println("✅ Seeded categories from JSON.");
            } catch (Exception e) {
                System.err.println("❌ Error seeding categories: " + e.getMessage());
                throw new RuntimeException("Failed to seed categories", e);
            }
        } else {
            System.out.println("ℹ️ Categories already exist; skipping category seeding.");
        }
    }

    @Transactional
    private void seedProductsIfMissing() {
        if (productRepo.count() > 0) {
            System.out.println("✅ Products already exist; skipping product seeding.");
            return;
        }

        try (InputStream inputStream = new ClassPathResource("db.json").getInputStream()) {
            Map<String, Object> db = mapper.readValue(inputStream, new TypeReference<>() {});

            List<Category> jsonCategories = mapper.convertValue(db.get("categories"), new TypeReference<List<Category>>() {});

            List<Category> existingCategories = categoryRepo.findAll();
            Map<String, Category> nameToCategory = existingCategories.stream()
                    .collect(Collectors.toMap(Category::getName, c -> c));

            Map<Long, Long> oldToNewCategoryId = new HashMap<>();
            for (Category jsonCat : jsonCategories) {
                Category matched = nameToCategory.get(jsonCat.getName());
                if (matched != null) {
                    oldToNewCategoryId.put(jsonCat.getId(), matched.getId());
                } else {
                    System.err.printf("⚠️ No matching category in DB for JSON category name '%s'%n", jsonCat.getName());
                }
            }

            List<Product> products = mapper.convertValue(db.get("products"), new TypeReference<List<Product>>() {});
            for (Product p : products) {
                p.setId(null);
                Long mappedCatId = oldToNewCategoryId.get(p.getCategoryId());
                if (mappedCatId == null) {
                    throw new RuntimeException("Cannot find mapped category for product " + p.getName());
                }
                Category category = categoryRepo.findById(mappedCatId)
                        .orElseThrow(() -> new RuntimeException("Category not found with id: " + mappedCatId));
                p.setCategory(category);
            }

            productRepo.saveAll(products);
            System.out.println("✅ Seeded products from JSON.");
        } catch (Exception e) {
            System.err.println("❌ Error seeding products: " + e.getMessage());
            throw new RuntimeException("Failed to seed products", e);
        }
    }

    /**
     * Custom deserializer that accepts:
     * - date-only strings like "2024-01-01" → treated as start of day
     * - full LocalDateTime strings like "2024-01-01T12:34:56"
     */
    private static class LenientLocalDateTimeDeserializer extends StdDeserializer<LocalDateTime> {

        private static final DateTimeFormatter DATE_ONLY = DateTimeFormatter.ISO_LOCAL_DATE;
        private static final DateTimeFormatter DATE_TIME = DateTimeFormatter.ISO_LOCAL_DATE_TIME;

        protected LenientLocalDateTimeDeserializer() {
            super(LocalDateTime.class);
        }

        @Override
        public LocalDateTime deserialize(JsonParser p, DeserializationContext ctxt) throws IOException {
            String text = p.getText();
            if (text == null || text.isBlank()) {
                return null;
            }
            try {
                if (text.length() == 10) { // e.g., "2024-01-01"
                    LocalDate d = LocalDate.parse(text, DATE_ONLY);
                    return d.atStartOfDay();
                }
                // try full datetime; if it lacks seconds, parse more flexibly
                return LocalDateTime.parse(text, DATE_TIME);
            } catch (DateTimeParseException e) {
                // Fallback: try appending time if missing T
                try {
                    return LocalDateTime.parse(text + "T00:00:00", DATE_TIME);
                } catch (DateTimeParseException ex) {
                    throw e; // original exception for visibility
                }
            }
        }
    }
}
