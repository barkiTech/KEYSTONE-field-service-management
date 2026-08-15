package com.keystone.backend.config;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.env.EnvironmentPostProcessor;
import org.springframework.core.env.ConfigurableEnvironment;
import org.springframework.core.env.MapPropertySource;

import java.net.URI;
import java.util.HashMap;
import java.util.Map;

/**
 * Converts Render-style postgres:// DATABASE_URL values to jdbc:postgresql://.
 * Local jdbc:postgresql:// URLs are left unchanged.
 */
public class DatasourceUrlEnvironmentPostProcessor implements EnvironmentPostProcessor {

    @Override
    public void postProcessEnvironment(ConfigurableEnvironment environment, SpringApplication application) {
        String url = firstNonBlank(
                environment.getProperty("SPRING_DATASOURCE_URL"),
                environment.getProperty("spring.datasource.url"),
                environment.getProperty("DATABASE_URL"));
        if (url == null || url.isBlank()) {
            return;
        }
        if (!url.startsWith("postgres://") && !url.startsWith("postgresql://")) {
            return;
        }

        try {
            URI uri = URI.create(url);
            String host = uri.getHost();
            if (host == null || host.isBlank()) {
                throw new IllegalArgumentException("missing host");
            }
            int port = uri.getPort() > 0 ? uri.getPort() : 5432;
            String path = uri.getPath() != null ? uri.getPath() : "";
            String db = path.startsWith("/") ? path.substring(1) : path;
            String jdbc = "jdbc:postgresql://" + host + ":" + port + "/" + db;
            if (uri.getQuery() != null && !uri.getQuery().isBlank()) {
                jdbc += "?" + uri.getQuery();
            }

            Map<String, Object> map = new HashMap<>();
            map.put("spring.datasource.url", jdbc);

            String userInfo = uri.getUserInfo();
            if (userInfo != null && !userInfo.isBlank()) {
                int colon = userInfo.indexOf(':');
                String user = colon >= 0 ? userInfo.substring(0, colon) : userInfo;
                String password = colon >= 0 ? userInfo.substring(colon + 1) : null;
                if (blank(environment.getProperty("SPRING_DATASOURCE_USERNAME"))
                        && blank(environment.getProperty("DATABASE_USERNAME"))
                        && !user.isBlank()) {
                    map.put("spring.datasource.username", user);
                }
                if (blank(environment.getProperty("SPRING_DATASOURCE_PASSWORD"))
                        && blank(environment.getProperty("DATABASE_PASSWORD"))
                        && password != null) {
                    map.put("spring.datasource.password", password);
                }
            }

            environment.getPropertySources().addFirst(new MapPropertySource("keystoneDatasourceUrl", map));
        } catch (Exception ex) {
            throw new IllegalStateException(
                    "DATABASE_URL / SPRING_DATASOURCE_URL must be a postgres:// or jdbc:postgresql:// URL",
                    ex);
        }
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
