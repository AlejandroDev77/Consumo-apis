package com.practica.backend.domain.port;

import com.practica.backend.domain.model.NasaImage;

import java.util.List;

public interface NasaImageServicePort {
    NasaImage getImageOfTheDay();
    NasaImage getImageByDate(String date);
    List<NasaImage> getRandomImages(int count);
    List<NasaImage> getImagesByDateRange(String startDate, String endDate);
}
