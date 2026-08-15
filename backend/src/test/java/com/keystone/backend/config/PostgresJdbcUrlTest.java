package com.keystone.backend.config;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertNull;
import static org.junit.jupiter.api.Assertions.assertThrows;
import static org.junit.jupiter.api.Assertions.assertTrue;

class PostgresJdbcUrlTest {

    @Test
    void convertsPostgresqlSchemeToJdbc() {
        PostgresJdbcUrl.Parsed parsed = PostgresJdbcUrl.parse(
                "postgresql://keystone_user:s3cret@dpg-example-a/keystone_db");

        assertTrue(parsed.converted());
        assertEquals("jdbc:postgresql://dpg-example-a:5432/keystone_db", parsed.jdbcUrl());
        assertEquals("keystone_user", parsed.username());
        assertEquals("s3cret", parsed.password());
    }

    @Test
    void convertsPostgresSchemeToJdbc() {
        PostgresJdbcUrl.Parsed parsed = PostgresJdbcUrl.parse(
                "postgres://keystone_user:s3cret@dpg-example-a:5432/keystone_db");

        assertTrue(parsed.converted());
        assertEquals("jdbc:postgresql://dpg-example-a:5432/keystone_db", parsed.jdbcUrl());
        assertEquals("keystone_user", parsed.username());
        assertEquals("s3cret", parsed.password());
    }

    @Test
    void leavesJdbcPostgresqlUnchanged() {
        String jdbc = "jdbc:postgresql://localhost:5433/keystone_db";
        PostgresJdbcUrl.Parsed parsed = PostgresJdbcUrl.parse(jdbc);

        assertFalse(parsed.converted());
        assertEquals(jdbc, parsed.jdbcUrl());
        assertNull(parsed.username());
        assertNull(parsed.password());
    }

    @Test
    void preservesLocalJdbcUrls() {
        String local = "jdbc:postgresql://localhost:5433/keystone_db";
        assertEquals(local, PostgresJdbcUrl.parse(local).jdbcUrl());
    }

    @Test
    void preservesQueryParametersIncludingSslMode() {
        PostgresJdbcUrl.Parsed parsed = PostgresJdbcUrl.parse(
                "postgresql://u:p@host.example:5432/db?sslmode=require");

        assertEquals("jdbc:postgresql://host.example:5432/db?sslmode=require", parsed.jdbcUrl());
        assertEquals("u", parsed.username());
        assertEquals("p", parsed.password());
    }

    @Test
    void decodesUrlEncodedPassword() {
        PostgresJdbcUrl.Parsed parsed = PostgresJdbcUrl.parse(
                "postgresql://user:p%40ss%3Aword@host:5432/db");

        assertEquals("user", parsed.username());
        assertEquals("p@ss:word", parsed.password());
        assertEquals("jdbc:postgresql://host:5432/db", parsed.jdbcUrl());
    }

    @Test
    void rejectsUnsupportedScheme() {
        assertThrows(IllegalArgumentException.class,
                () -> PostgresJdbcUrl.parse("mysql://user:pass@host:3306/db"));
    }
}
