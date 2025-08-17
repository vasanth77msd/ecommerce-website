package com.ecommerce.backend.entity;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import jakarta.persistence.*;
import java.math.BigDecimal;
import java.time.LocalDateTime;

@Entity
@Table(name = "products")
@JsonIgnoreProperties(ignoreUnknown = true)
public class Product {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // Proper JPA relationship instead of raw categoryId
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "category_id", nullable = false)
    @JsonIgnoreProperties({"hibernateLazyInitializer", "handler"})
    private Category category;

    // This is a temporary field to capture the categoryId from the JSON
    @Transient
    private Long categoryId;

    private String name;
    private String description;
    private BigDecimal price;
    private String imageUrl;
    private Integer quantity;

    private LocalDateTime createdAt = LocalDateTime.now();
    private LocalDateTime updatedAt;

    // Getters / setters
    public Long getId() { 
        return id; 
    }

    public void setId(Long id) { 
        this.id = id; 
    }

    // Convenience to satisfy code expecting categoryId
    public Long getCategoryId() {
        if (category != null) {
            return category.getId();
        }
        return categoryId;
    }

    public void setCategoryId(Long categoryId) {
        this.categoryId = categoryId;
    }

    public Category getCategory() {
        return category;
    }
    public void setCategory(Category category) {
        this.category = category;
    }

    public String getName() { 
        return name; 
    }
    public void setName(String n) { 
        this.name = n; 
    }

    public String getDescription() { 
        return description; 
    }
    public void setDescription(String d) { 
        this.description = d; 
    }

    public BigDecimal getPrice() { 
        return price; 
    }
    public void setPrice(BigDecimal p) { 
        this.price = p; 
    }

    public String getImageUrl() { 
        return imageUrl; 
    }
    public void setImageUrl(String u) { 
        this.imageUrl = u; 
    }

    public Integer getQuantity() { 
        return quantity; 
    }
    public void setQuantity(Integer q) { 
        this.quantity = q; 
    }

    public LocalDateTime getCreatedAt() { 
        return createdAt; 
    }
    public void setCreatedAt(LocalDateTime c) { 
        this.createdAt = c; 
    }

    public LocalDateTime getUpdatedAt() {
        return updatedAt;
    }

    public void setUpdatedAt(LocalDateTime updatedAt) {
        this.updatedAt = updatedAt;
    }
}
