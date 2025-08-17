// backend/src/main/java/com/ecommerce/backend/dto/SigninRequest.java
package com.ecommerce.backend.dto;

public class SigninRequest {
    private String email;
    private String password;

    // Getters / setters
    public String getEmail() { return email; }
    public void setEmail(String e) { this.email = e; }
    public String getPassword() { return password; }
    public void setPassword(String p) { this.password = p; }
}
