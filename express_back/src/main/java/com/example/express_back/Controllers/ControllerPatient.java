package com.example.express_back.Controllers;

import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestParam;


@RestController
@RequestMapping("/api")
public class ControllerPatient {
    @GetMapping("/patient")
    public String getMethodName(@RequestParam String param) {
        return new String(" Je suis les donnees du patient");
    }
    
    
}
