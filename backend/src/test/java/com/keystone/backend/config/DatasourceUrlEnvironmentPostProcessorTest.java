package com.keystone.backend.config;

import org.junit.jupiter.api.Test;
import org.springframework.boot.SpringApplication;
import org.springframework.mock.env.MockEnvironment;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertNull;

class DatasourceUrlEnvironmentPostProcessorTest {

    private final DatasourceUrlEnvironmentPostProcessor processor =
            new DatasourceUrlEnvironmentPostProcessor();
    private final SpringApplication application = new SpringApplication();

    @Test
    void convertsRenderPostgresqlDatabaseUrlBeforeDatasourceStarts() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("DATABASE_URL", "postgresql://render_user:render_pass@dpg-abc/keystone_db");
        env.setProperty("spring.datasource.url", "jdbc:postgresql://localhost:5433/keystone_db");

        processor.postProcessEnvironment(env, application);

        assertEquals("jdbc:postgresql://dpg-abc:5432/keystone_db", env.getProperty("spring.datasource.url"));
        assertEquals("render_user", env.getProperty("spring.datasource.username"));
        assertEquals("render_pass", env.getProperty("spring.datasource.password"));
    }

    @Test
    void convertsPostgresSchemeDatabaseUrl() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("DATABASE_URL", "postgres://u:p@host:5432/db");

        processor.postProcessEnvironment(env, application);

        assertEquals("jdbc:postgresql://host:5432/db", env.getProperty("spring.datasource.url"));
        assertEquals("u", env.getProperty("spring.datasource.username"));
        assertEquals("p", env.getProperty("spring.datasource.password"));
    }

    @Test
    void leavesJdbcSpringDatasourceUrlUnchanged() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("SPRING_DATASOURCE_URL", "jdbc:postgresql://localhost:5433/keystone_db");
        env.setProperty("spring.datasource.url", "jdbc:postgresql://localhost:5433/keystone_db");

        processor.postProcessEnvironment(env, application);

        assertEquals("jdbc:postgresql://localhost:5433/keystone_db", env.getProperty("spring.datasource.url"));
        assertNull(env.getPropertySources().get(DatasourceUrlEnvironmentPostProcessor.PROPERTY_SOURCE_NAME));
    }

    @Test
    void convertsSpringDatasourceUrlWhenRenderStyle() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("SPRING_DATASOURCE_URL", "postgresql://u:p@host:5432/db");

        processor.postProcessEnvironment(env, application);

        assertEquals("jdbc:postgresql://host:5432/db", env.getProperty("spring.datasource.url"));
    }

    @Test
    void doesNotOverrideExplicitUsernameAndPasswordEnv() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("DATABASE_URL", "postgresql://url_user:url_pass@host:5432/db");
        env.setProperty("DATABASE_USERNAME", "explicit_user");
        env.setProperty("DATABASE_PASSWORD", "explicit_pass");

        processor.postProcessEnvironment(env, application);

        assertEquals("jdbc:postgresql://host:5432/db", env.getProperty("spring.datasource.url"));
        assertNull(env.getProperty("spring.datasource.username"));
        assertNull(env.getProperty("spring.datasource.password"));
    }

    @Test
    void preservesSslQueryOnConversion() {
        MockEnvironment env = new MockEnvironment();
        env.setProperty("DATABASE_URL", "postgresql://u:p@host:5432/db?sslmode=require");

        processor.postProcessEnvironment(env, application);

        assertEquals("jdbc:postgresql://host:5432/db?sslmode=require", env.getProperty("spring.datasource.url"));
    }
}
