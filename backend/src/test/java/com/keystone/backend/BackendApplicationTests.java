package com.keystone.backend;

import org.junit.jupiter.api.Disabled;
import org.junit.jupiter.api.Test;
import org.springframework.boot.test.context.SpringBootTest;

/**
 * Full context load requires a running PostgreSQL instance matching application.properties.
 * Unit/security tests cover auth, RBAC, lifecycle, and parts without DB.
 */
@SpringBootTest
@Disabled("Requires local PostgreSQL — enable when DB is available")
class BackendApplicationTests {

	@Test
	void contextLoads() {
	}

}
