package com.careerai.backend;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.bind.annotation.CrossOrigin;

@CrossOrigin(origins = "http://127.0.0.1:5500")
@RestController

public class TestController {

    @GetMapping("/")
    public String home() {
        return "Welcome to CareerAI Backend!";
    }

    @PostMapping("/analyze")
    public String analyzeResume(@RequestBody String resumeText) {
        return "Resume received successfully!";
    }
}
