package com.practica.backend.domain.model;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class NasaImage {
    private String title;
    private String explanation;
    private String url;

    @JsonProperty("hdurl")
    private String hdUrl;

    private String date;

    @JsonProperty("media_type")
    private String mediaType;

    private String copyright;

    @JsonProperty("thumbnail_url")
    private String thumbnailUrl;

    @JsonProperty("service_version")
    private String serviceVersion;
}
