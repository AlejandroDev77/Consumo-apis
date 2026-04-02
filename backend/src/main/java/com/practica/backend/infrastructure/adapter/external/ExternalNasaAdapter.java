package com.practica.backend.infrastructure.adapter.external;

import com.practica.backend.domain.exception.NasaApiException;
import com.practica.backend.domain.model.NasaImage;
import com.practica.backend.domain.port.NasaImageServicePort;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.RestClient;

import java.util.List;

@Component
public class ExternalNasaAdapter implements NasaImageServicePort {

    private final RestClient restClient;
    private final String apiKey;

    public ExternalNasaAdapter(RestClient restClient,
                               @Value("${nasa.api.base-url}") String baseUrl,
                               @Value("${nasa.api.key}") String apiKey) {
        this.restClient = restClient.mutate()
                .baseUrl(baseUrl)
                .build();
        this.apiKey = apiKey;
    }

    @Override
    public NasaImage getImageOfTheDay() {
        try {
            return restClient.get()
                    .uri("/planetary/apod?api_key={apiKey}&thumbs=true", apiKey)
                    .retrieve()
                    .body(NasaImage.class);
        } catch (HttpClientErrorException ex) {
            handleHttpError(ex);
            throw new NasaApiException("Error fetching image of the day", ex.getStatusCode().value());
        }
    }

    @Override
    public NasaImage getImageByDate(String date) {
        try {
            return restClient.get()
                    .uri("/planetary/apod?api_key={apiKey}&date={date}&thumbs=true", apiKey, date)
                    .retrieve()
                    .body(NasaImage.class);
        } catch (HttpClientErrorException ex) {
            handleHttpError(ex);
            throw new NasaApiException("Error fetching image for date: " + date, ex.getStatusCode().value());
        }
    }

    @Override
    public List<NasaImage> getRandomImages(int count) {
        try {
            return restClient.get()
                    .uri("/planetary/apod?api_key={apiKey}&count={count}&thumbs=true", apiKey, count)
                    .retrieve()
                    .body(new ParameterizedTypeReference<>() {});
        } catch (HttpClientErrorException ex) {
            handleHttpError(ex);
            throw new NasaApiException("Error fetching random images", ex.getStatusCode().value());
        }
    }

    @Override
    public List<NasaImage> getImagesByDateRange(String startDate, String endDate) {
        try {
            return restClient.get()
                    .uri("/planetary/apod?api_key={apiKey}&start_date={startDate}&end_date={endDate}&thumbs=true", 
                            apiKey, startDate, endDate)
                    .retrieve()
                    .body(new ParameterizedTypeReference<>() {});
        } catch (HttpClientErrorException ex) {
            handleHttpError(ex);
            throw new NasaApiException("Error fetching images from " + startDate + " to " + endDate, 
                    ex.getStatusCode().value());
        }
    }

    private void handleHttpError(HttpClientErrorException ex) {
        switch (ex.getStatusCode().value()) {
            case 429 -> throw new NasaApiException(
                    "Rate limit exceeded. The NASA API has throttled requests. Please try again later.",
                    429);
            case 404 -> throw new NasaApiException(
                    "Image not found in NASA API",
                    404);
            case 401, 403 -> throw new NasaApiException(
                    "Invalid API key or insufficient permissions",
                    ex.getStatusCode().value());
            default -> throw new NasaApiException(
                    "Error communicating with NASA API: " + ex.getMessage(),
                    ex.getStatusCode().value());
        }
    }
}
