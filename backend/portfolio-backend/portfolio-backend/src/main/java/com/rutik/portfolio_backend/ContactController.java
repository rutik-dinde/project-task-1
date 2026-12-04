package com.rutik.portfolio_backend;

import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;
import org.springframework.http.HttpStatus;

@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5174")
public class ContactController {

    private final ContactRepository repository;

    public ContactController(ContactRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<String> saveContact(
            @RequestBody ContactMessage contact) {

        repository.save(contact);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("Message saved successfully!");
    }
}