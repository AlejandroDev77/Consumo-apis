package com.practica.backend.application.service;

import com.practica.backend.domain.model.NasaImage;
import com.practica.backend.domain.port.NasaImageServicePort;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import org.springframework.cache.annotation.Cacheable;

@Service
@RequiredArgsConstructor
public class NasaImageService {

    private final NasaImageServicePort nasaImageServicePort;

    @Cacheable("apod_today")
    public NasaImage getImageOfTheDay() {
        return nasaImageServicePort.getImageOfTheDay();
    }

    @Cacheable(value = "apod_date", key = "#date")
    public NasaImage getImageByDate(String date) {
        return nasaImageServicePort.getImageByDate(date);
    }

    public List<NasaImage> getRandomImages(int count) {
        return nasaImageServicePort.getRandomImages(count);
    }

    public List<NasaImage> getImagesByDateRange(String startDate, String endDate) {
        return nasaImageServicePort.getImagesByDateRange(startDate, endDate);
    }
}
