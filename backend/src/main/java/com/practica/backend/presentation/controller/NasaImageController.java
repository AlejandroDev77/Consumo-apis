package com.practica.backend.presentation.controller;

import com.practica.backend.application.service.NasaImageService;
import com.practica.backend.domain.model.NasaImage;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/nasa")
@RequiredArgsConstructor
public class NasaImageController {

    private final NasaImageService nasaImageService;

    
    @GetMapping("/apod")
    public ResponseEntity<NasaImage> getImageOfTheDay() {
        NasaImage image = nasaImageService.getImageOfTheDay();
        return ResponseEntity.ok(image);
    }

    
    @GetMapping("/apod/{date}")
    public ResponseEntity<NasaImage> getImageByDate(@PathVariable String date) {
        NasaImage image = nasaImageService.getImageByDate(date);
        return ResponseEntity.ok(image);
    }

  
    @GetMapping("/apod/random")
    public ResponseEntity<List<NasaImage>> getRandomImages(
            @RequestParam(defaultValue = "10") int count) {
        List<NasaImage> images = nasaImageService.getRandomImages(count);
        return ResponseEntity.ok(images);
    }

    @GetMapping("/apod/range")
    public ResponseEntity<List<NasaImage>> getImagesByDateRange(
            @RequestParam String startDate,
            @RequestParam String endDate) {
        List<NasaImage> images = nasaImageService.getImagesByDateRange(startDate, endDate);
        return ResponseEntity.ok(images);
    }
}
