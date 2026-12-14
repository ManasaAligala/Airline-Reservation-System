package airline_reservation_system.config;

import java.util.List;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.http.HttpMethod;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.config.http.SessionCreationPolicy;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;
import org.springframework.security.web.authentication.UsernamePasswordAuthenticationFilter;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.CorsConfigurationSource;
import org.springframework.web.cors.UrlBasedCorsConfigurationSource;

import airline_reservation_system.security.JwtAuthenticationFilter;

@Configuration
public class SecurityConfig {

    private final JwtAuthenticationFilter jwtAuthenticationFilter;

    public SecurityConfig(
            JwtAuthenticationFilter jwtAuthenticationFilter) {

        this.jwtAuthenticationFilter = jwtAuthenticationFilter;
    }

    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }

    @Bean
    public SecurityFilterChain securityFilterChain(HttpSecurity http)
            throws Exception {

        http
            .csrf(csrf -> csrf.disable())

            .cors(cors ->
                cors.configurationSource(corsConfigurationSource())
            )

            .sessionManagement(session ->
                session.sessionCreationPolicy(
                    SessionCreationPolicy.STATELESS
                )
            )

            .authorizeHttpRequests(auth -> auth

                // Public APIs
                .requestMatchers(
                    "/api/users/register",
                    "/api/users/login"
                ).permitAll()

                // ADMIN-only APIs
                .requestMatchers("/api/users/admin/**")
                .hasRole("ADMIN")

                // CUSTOMER-only APIs
                .requestMatchers("/api/users/customer/**")
                .hasRole("CUSTOMER")

                // Logged-in users
                .requestMatchers("/api/users/profile")
                .authenticated()

                // ADMIN airport permissions
                .requestMatchers(
                    HttpMethod.POST,
                    "/api/airports/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.PUT,
                    "/api/airports/**"
                ).hasRole("ADMIN")

                .requestMatchers(
                    HttpMethod.DELETE,
                    "/api/airports/**"
                ).hasRole("ADMIN")

                // Airport viewing permissions
                .requestMatchers(
                    HttpMethod.GET,
                    "/api/airports/**"
                ).hasAnyRole("ADMIN", "CUSTOMER")
                // ADMIN-only aircraft management
.requestMatchers(
    HttpMethod.POST,
    "/api/aircraft/**"
).hasRole("ADMIN")

.requestMatchers(
    HttpMethod.PUT,
    "/api/aircraft/**"
).hasRole("ADMIN")

.requestMatchers(
    HttpMethod.DELETE,
    "/api/aircraft/**"
).hasRole("ADMIN")

// Aircraft viewing permissions
.requestMatchers(
    HttpMethod.GET,
    "/api/aircraft/**"
).hasAnyRole("ADMIN", "CUSTOMER")
                .anyRequest().permitAll()
            )

            .addFilterBefore(
                jwtAuthenticationFilter,
                UsernamePasswordAuthenticationFilter.class
            );

        return http.build();
    }

    // CORS configuration
    @Bean
    public CorsConfigurationSource corsConfigurationSource() {

        CorsConfiguration configuration =
                new CorsConfiguration();

        configuration.setAllowedOrigins(
                List.of("http://localhost:5173")
        );

        configuration.setAllowedMethods(
                List.of(
                    "GET",
                    "POST",
                    "PUT",
                    "DELETE",
                    "OPTIONS"
                )
        );

        configuration.setAllowedHeaders(
                List.of("*")
        );

        configuration.setAllowCredentials(true);

        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();

        source.registerCorsConfiguration(
                "/**",
                configuration
        );

        return source;
    }
}
