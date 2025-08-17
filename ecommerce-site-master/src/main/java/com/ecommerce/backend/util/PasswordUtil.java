// backend/src/main/java/com/ecommerce/backend/util/PasswordUtil.java
package com.ecommerce.backend.util;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;

import java.security.SecureRandom;
import java.util.Base64;
import java.util.Collections;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class PasswordUtil {

    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public String generateSalt() {
        byte[] b = new byte[16];
        new SecureRandom().nextBytes(b);
        return Base64.getEncoder().encodeToString(b);
    }

    public String hash(String rawPassword, String salt) {
        String combined = rawPassword + salt;
        return encoder.encode(combined);
    }

    public boolean matches(String rawPassword, String salt, String storedHash) {
        String combined = rawPassword + salt;
        return encoder.matches(combined, storedHash);
    }

    public boolean isStrong(String pwd) {
        return pwd.matches("^(?=.{8,10}$)(?=.*[A-Z])(?=.*[a-z])(?=.*\\d)(?=.*\\W).*$");
    }

    public String generateStrongPassword() {
        String upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
        String lower = "abcdefghijklmnopqrstuvwxyz";
        String digits = "0123456789";
        String special = "!@#$%^&*()-_=+[]{}|;:'\",.<>?/";
        SecureRandom rnd = new SecureRandom();
        StringBuilder sb = new StringBuilder();
        sb.append(upper.charAt(rnd.nextInt(upper.length())));
        sb.append(lower.charAt(rnd.nextInt(lower.length())));
        sb.append(digits.charAt(rnd.nextInt(digits.length())));
        sb.append(special.charAt(rnd.nextInt(special.length())));
        String all = upper + lower + digits + special;
        while (sb.length() < 8) {
            sb.append(all.charAt(rnd.nextInt(all.length())));
        }
        List<Character> list = sb.chars().mapToObj(c -> (char) c).collect(Collectors.toList());
        Collections.shuffle(list);
        StringBuilder out = new StringBuilder();
        for (char c : list) out.append(c);
        return out.substring(0, 8);
    }
}
