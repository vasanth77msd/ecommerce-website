// backend/src/main/java/com/ecommerce/backend/dto/SignupRequest.java
package com.ecommerce.backend.dto;

import java.time.LocalDate;

public class SignupRequest {
    private String firstName;
    private String lastName;
    private LocalDate dob;
    private String email;
    private String password;

    // Getters / setters
    public String getFirstName() { return firstName; }
    public void setFirstName(String f) { this.firstName = f; }
    public String getLastName() { return lastName; }
    public void setLastName(String l) { this.lastName = l; }
    public LocalDate getDob() { return dob; }
    public void setDob(LocalDate d) { this.dob = d; }
    public String getEmail() { return email; }
    public void setEmail(String e) { this.email = e; }
    public String getPassword() { return password; }
    public void setPassword(String p) { this.password = p; }
}
