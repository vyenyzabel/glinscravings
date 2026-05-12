package com.glinscravings;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.web.bind.annotation.*;
import java.util.ArrayList;
import java.util.List;

@SpringBootApplication
@RestController
@CrossOrigin(origins = "*") 
@RequestMapping("/api")
public class Main {

    // This is your temporary "Database"
    private static List<User> userList = new ArrayList<>();

    public static void main(String[] args) {
        SpringApplication.run(Main.class, args);
        System.out.println("Backend is running! Default account (admin/1234) is ready.");
    }

    @PostMapping("/register")
    public String register(@RequestBody User newUser) {
        for (User u : userList) {
            if (u.username.equals(newUser.username)) {
                return "Error: Username already exists!";
            }
        }
        userList.add(newUser);
        return "success";
    }

    @PostMapping("/login")
    public String login(@RequestBody UserLoginRequest request) {
        // For now, this is a "Hardcoded" check until we link MySQL
        if ("admin".equals(request.username) && "1234".equals(request.password)) {
            return "success";
        }
        return "failure";
    }
}

class UserLoginRequest {
    public String username;
    public String password;
}

class User {
    public String fullName;
    public String username;
    public String password;
    public String role;
}