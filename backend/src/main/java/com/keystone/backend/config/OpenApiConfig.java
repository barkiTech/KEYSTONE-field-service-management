package com.keystone.backend.config;

import io.swagger.v3.oas.models.Components;
import io.swagger.v3.oas.models.OpenAPI;
import io.swagger.v3.oas.models.info.Info;
import io.swagger.v3.oas.models.security.SecurityRequirement;
import io.swagger.v3.oas.models.security.SecurityScheme;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class OpenApiConfig {

    @Bean
    public OpenAPI keystoneOpenApi() {
        final String scheme = "bearerAuth";
        return new OpenAPI()
                .info(new Info()
                        .title("KEYSTONE Field Service Management API")
                        .description("""
                                Official roles: DISPATCHER, TECHNICIAN, MANAGER, ADMIN, CUSTOMER.
                                Work-order lifecycle: NEW → ASSIGNED → IN_PROGRESS ↔ ON_HOLD → COMPLETED → CLOSED; CANCELLED terminal.
                                Authenticate via POST /api/auth/login then use Bearer JWT.
                                """)
                        .version("1.0"))
                .addSecurityItem(new SecurityRequirement().addList(scheme))
                .components(new Components().addSecuritySchemes(scheme,
                        new SecurityScheme()
                                .name(scheme)
                                .type(SecurityScheme.Type.HTTP)
                                .scheme("bearer")
                                .bearerFormat("JWT")));
    }
}
