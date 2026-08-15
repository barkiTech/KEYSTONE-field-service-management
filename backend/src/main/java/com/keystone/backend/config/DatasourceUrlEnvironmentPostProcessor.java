package com.keystone.backend.config;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.Ordered;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;
import org.springframework.core.env.PropertySource;

import java.util.LinkedHashMap;
import java.util.Map;

/**
 * Ensures datasource URL is JDBC-compatible before DataSource/Flyway/Hikari start.
 * Converts Render {@code postgresql://} / {@code postgres://} values from
 * {@code DATABASE_URL} or {@code SPRING_DATASOURCE_URL}.
 * <p>
 * Must be registered in {@code META-INF/spring.factories} (Spring Boot 3.5 loads EPPs
 * via {@code SpringFactoriesLoader}, not the AutoConfiguration.imports-style path).
 */
public class DatasourceUrlEnvironmentPostProcessor implements EnvironmentPostProcessor, Ordered {

    static final String PROPERTY_SOURCE_NAME = "keystoneDatasourceUrl";

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        String raw = firstNonBlank(
                environment.getProperty("SPRING_DATASOURCE_URL"),
                environment.getProperty("DATABASE_URL"),
                environment.getProperty("spring.datasource.url"));
        if (raw == null || raw.isBlank()) {
            return;
        }

        // Only rewrite Render-style schemes; leave jdbc:postgresql:// unchanged.
        if (!raw.startsWith("postgres://") && !raw.startsWith("postgresql://")) {
            return;
        }

        try {
            PostgresJdbcUrl.Parsed parsed = PostgresJdbcUrl.parse(raw);
            Map<String, Object> map = new LinkedHashMap<>();
            map.put("spring.datasource.url", parsed.jdbcUrl());

            boolean usernameProvided = !blank(environment.getProperty("SPRING_DATASOURCE_USERNAME"))
                    || !blank(environment.getProperty("DATABASE_USERNAME"));
            boolean passwordProvided = !blank(environment.getProperty("SPRING_DATASOURCE_PASSWORD"))
                    || !blank(environment.getProperty("DATABASE_PASSWORD"));

            if (!usernameProvided && parsed.username() != null && !parsed.username().isBlank()) {
                map.put("spring.datasource.username", parsed.username());
            }
            if (!passwordProvided && parsed.password() != null) {
                map.put("spring.datasource.password", parsed.password());
            }

            PropertySource<?> existing = environment.getPropertySources().get(PROPERTY_SOURCE_NAME);
            if (existing != null) {
                environment.getPropertySources().remove(PROPERTY_SOURCE_NAME);
            }
            environment.getPropertySources().addFirst(new MapPropertySource(PROPERTY_SOURCE_NAME, map));
        } catch (RuntimeException ex) {
            throw new IllegalStateException(
                    "DATABASE_URL / SPRING_DATASOURCE_URL must be a postgres://, postgresql://, or jdbc:postgresql:// URL",
                    ex);
        }
    }

    @Override
    public int getOrder() {
        // After application.properties / env are available; before DataSource creation.
        return Ordered.LOWEST_PRECEDENCE;
    }

    private static String firstNonBlank(String... values) {
        for (String value : values) {
            if (value != null && !value.isBlank()) {
                return value;
            }
        }
        return null;
    }

    private static boolean blank(String value) {
        return value == null || value.isBlank();
    }
}
