package com.keystone.backend.config;

import java.net.URI;
import java.net.URLDecoder;
import java.nio.charset.StandardCharsets;
import java.util.Objects;

/**
 * Normalizes Render-style {@code postgres://} / {@code postgresql://} URLs to
 * JDBC URLs that the PostgreSQL driver and Hikari accept.
 */
public final class PostgresJdbcUrl {

    public record Parsed(
            String jdbcUrl,
            String username,
            String password,
            boolean converted) {
    }

    private PostgresJdbcUrl() {
    }

    /**
     * @param rawUrl connection URL (jdbc, postgres, or postgresql scheme)
     * @return normalized JDBC URL and optional credentials extracted from user-info
     */
    public static Parsed parse(String rawUrl) {
        Objects.requireNonNull(rawUrl, "rawUrl");
        String trimmed = rawUrl.trim();
        if (trimmed.isEmpty()) {
            throw new IllegalArgumentException("Database URL must not be blank");
        }

        if (trimmed.startsWith("jdbc:postgresql://")) {
            return new Parsed(trimmed, null, null, false);
        }

        String withoutScheme;
        if (trimmed.startsWith("postgresql://")) {
            withoutScheme = trimmed.substring("postgresql://".length());
        } else if (trimmed.startsWith("postgres://")) {
            withoutScheme = trimmed.substring("postgres://".length());
        } else {
            throw new IllegalArgumentException(
                    "Unsupported database URL scheme (expected jdbc:postgresql://, postgresql://, or postgres://)");
        }

        // Re-parse via URI using a generic scheme so user-info / host / path work consistently.
        URI uri = URI.create("postgresql://" + withoutScheme);
        String host = uri.getHost();
        if (host == null || host.isBlank()) {
            throw new IllegalArgumentException("Database URL is missing host");
        }

        int port = uri.getPort() > 0 ? uri.getPort() : 5432;
        String path = uri.getPath() != null ? uri.getPath() : "";
        String database = path.startsWith("/") ? path.substring(1) : path;
        if (database.contains("/")) {
            database = database.substring(0, database.indexOf('/'));
        }

        StringBuilder jdbc = new StringBuilder("jdbc:postgresql://")
                .append(host)
                .append(':')
                .append(port)
                .append('/')
                .append(database);
        if (uri.getRawQuery() != null && !uri.getRawQuery().isBlank()) {
            jdbc.append('?').append(uri.getRawQuery());
        }

        String username = null;
        String password = null;
        String userInfo = uri.getRawUserInfo() != null ? uri.getRawUserInfo() : uri.getUserInfo();
        if (userInfo != null && !userInfo.isBlank()) {
            int colon = userInfo.indexOf(':');
            if (colon >= 0) {
                username = decode(userInfo.substring(0, colon));
                password = decode(userInfo.substring(colon + 1));
            } else {
                username = decode(userInfo);
            }
        }

        return new Parsed(jdbc.toString(), username, password, true);
    }

    private static String decode(String value) {
        return URLDecoder.decode(value, StandardCharsets.UTF_8);
    }
}
