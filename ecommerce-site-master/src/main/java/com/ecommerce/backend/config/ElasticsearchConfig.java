// package com.ecommerce.backend.config;

// import co.elastic.clients.elasticsearch.ElasticsearchClient;
// import co.elastic.clients.json.jackson.JacksonJsonpMapper;
// import co.elastic.clients.transport.rest_client.RestClientTransport;
// import org.apache.http.HttpHost;
// import org.apache.http.auth.AuthScope;
// import org.apache.http.auth.UsernamePasswordCredentials;
// import org.apache.http.impl.client.BasicCredentialsProvider;
// import org.apache.http.client.CredentialsProvider;
// import org.elasticsearch.client.RestClient;
// import org.springframework.beans.factory.annotation.Value;
// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;

// @Configuration
// public class ElasticsearchConfig {

//     @Value("${elasticsearch.host}")
//     private String esHost; // e.g., http://localhost:9200

//     @Value("${elasticsearch.username:}")
//     private String esUsername;

//     @Value("${elasticsearch.password:}")
//     private String esPassword;

//     @Bean
//     public ElasticsearchClient elasticsearchClient() {
//         if (esHost == null || esHost.isBlank()) {
//             throw new IllegalStateException("Elasticsearch host is not configured (elasticsearch.host).");
//         }

//         // Build low-level REST client
//         RestClient.Builder builder = RestClient.builder(HttpHost.create(esHost));

//         if (esUsername != null && !esUsername.isBlank()) {
//             CredentialsProvider credentialsProvider = new BasicCredentialsProvider();
//             credentialsProvider.setCredentials(
//                     AuthScope.ANY,
//                     new UsernamePasswordCredentials(esUsername, esPassword)
//             );
//             builder.setHttpClientConfigCallback(httpClientBuilder ->
//                     httpClientBuilder.setDefaultCredentialsProvider(credentialsProvider)
//             );
//         }

//         RestClient restClient = builder.build();

//         // Create the transport with a Jackson mapper
//         RestClientTransport transport = new RestClientTransport(
//                 restClient, new JacksonJsonpMapper()
//         );

//         // And return the high-level client
//         return new ElasticsearchClient(transport);
//     }
// }


// package com.ecommerce.backend.config;

// import co.elastic.clients.elasticsearch.ElasticsearchClient;
// import co.elastic.clients.elasticsearch._types.ElasticsearchException;
// import co.elastic.clients.json.jackson.JacksonJsonpMapper;
// import co.elastic.clients.transport.ElasticsearchTransport;
// import co.elastic.clients.transport.rest_client.RestClientTransport;
// import org.apache.http.HttpHost;
// import org.elasticsearch.client.RestClient;
// import org.springframework.context.annotation.Bean;
// import org.springframework.context.annotation.Configuration;

// @Configuration
// public class ElasticsearchConfig {

//     @Bean
//     public ElasticsearchClient elasticsearchClient() {
//         RestClient restClient = RestClient.builder(
//                 new HttpHost("localhost", 9200, "http")
//         ).build();

//         ElasticsearchTransport transport = new RestClientTransport(
//                 restClient,
//                 new JacksonJsonpMapper()
//         );

//         return new ElasticsearchClient(transport);
//     }
// }


package com.ecommerce.backend.config;

import co.elastic.clients.elasticsearch.ElasticsearchClient;
import co.elastic.clients.json.jackson.JacksonJsonpMapper;
import co.elastic.clients.transport.ElasticsearchTransport;
import co.elastic.clients.transport.rest_client.RestClientTransport;
import org.apache.http.HttpHost;
import org.elasticsearch.client.RestClient;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class ElasticsearchConfig {

    @Bean
    public ElasticsearchClient elasticsearchClient() {
        RestClient restClient = RestClient.builder(
                new HttpHost("localhost", 9200, "http")
        ).build();

        ElasticsearchTransport transport = new RestClientTransport(
                restClient,
                new JacksonJsonpMapper()
        );

        return new ElasticsearchClient(transport);
    }
}
