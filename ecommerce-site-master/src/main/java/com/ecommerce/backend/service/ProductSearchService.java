package com.ecommerce.backend.service;

import co.elastic.clients.elasticsearch.ElasticsearchClient;
import co.elastic.clients.elasticsearch.core.SearchResponse;
import com.ecommerce.backend.search.ProductDocument;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class ProductSearchService {

    private final ElasticsearchClient elasticsearchClient;
    private static final String INDEX_NAME = "products";

    public void indexProduct(ProductDocument productDoc) throws IOException {
        boolean indexExists = elasticsearchClient.indices().exists(e -> e.index(INDEX_NAME)).value();
        if (!indexExists) {
            elasticsearchClient.indices().create(c -> c.index(INDEX_NAME));
        }

        elasticsearchClient.index(i -> i
                .index(INDEX_NAME)
                .id(String.valueOf(productDoc.getId()))
                .document(productDoc)
        );
    }

    /**
     * Searches Elasticsearch and returns matching Product IDs
     */
    public List<Long> searchProductIds(String keyword) throws IOException {
        System.out.println("Searching for keyword: " + keyword);
        String[] tokens = keyword.split(" ");
        Double maxPrice = null;
        StringBuilder searchKeyword = new StringBuilder();

        for (int i = 0; i < tokens.length; i++) {
            if (tokens[i].equalsIgnoreCase("under") && i + 1 < tokens.length) {
                try {
                    maxPrice = Double.parseDouble(tokens[i + 1]);
                    i++; // skip the price value
                } catch (NumberFormatException e) {
                    // ignore
                }
            } else {
                searchKeyword.append(tokens[i]).append(" ");
            }
        }

        String finalKeyword = searchKeyword.toString().trim();
        Double finalMaxPrice = maxPrice;

        SearchResponse<ProductDocument> response = elasticsearchClient.search(s -> {
            s.index(INDEX_NAME)
                    .query(q -> q
                            .bool(b -> {
                                b.must(m -> m
                                        .multiMatch(mm -> mm
                                                .fields("name", "description", "categoryName")
                                                .query(finalKeyword)
                                        )
                                );
                                if (finalMaxPrice != null) {
                                    b.filter(f -> f
                                            .range(r -> r
                                                    .field("price")
                                                    .lte(co.elastic.clients.json.JsonData.of(finalMaxPrice))
                                            )
                                    );
                                }
                                return b;
                            })
                    );
            return s;
        }, ProductDocument.class);

        List<Long> ids = response.hits().hits().stream()
                .map(hit -> hit.source().getId())
                .collect(Collectors.toList());
        System.out.println("Found " + ids.size() + " products in Elasticsearch.");
        return ids;
    }
}
