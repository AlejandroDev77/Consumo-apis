package com.practica.backend.domain.exception;

public class NasaApiException extends RuntimeException {

    private final int statusCode;
    private final String errorCode;

    public NasaApiException(String message, int statusCode, String errorCode) {
        super(message);
        this.statusCode = statusCode;
        this.errorCode = errorCode;
    }

    public NasaApiException(String message, int statusCode) {
        this(message, statusCode, null);
    }

    public int getStatusCode() {
        return statusCode;
    }

    public String getErrorCode() {
        return errorCode;
    }
}
