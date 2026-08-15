package com.keystone.backend.config;

import com.keystone.backend.entity.Customer;
import com.keystone.backend.entity.Engineer;
import com.keystone.backend.entity.Role;
import com.keystone.backend.entity.Site;
import com.keystone.backend.entity.User;
import com.keystone.backend.repository.CustomerRepository;
import com.keystone.backend.repository.EngineerRepository;
import com.keystone.backend.repository.RoleRepository;
import com.keystone.backend.repository.SiteRepository;
import com.keystone.backend.repository.UserRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

/**
 * Seeds safe development/demo users with BCrypt hashes.
 * Does not overwrite existing users.
 * Demo password for all seeded accounts: Password1!
 *
 * Also ensures the demo customer (Acme Facilities Demo) has at least one site
 * so the customer portal (F9) can raise a work order immediately after startup.
 */
@Component
public class DemoDataSeeder implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(DemoDataSeeder.class);
    public static final String DEMO_PASSWORD = "Password1!";
    public static final String DEMO_CUSTOMER_NAME = "Acme Facilities Demo";
    public static final String DEMO_SITE_NAME = "Acme HQ";

    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final CustomerRepository customerRepository;
    private final EngineerRepository engineerRepository;
    private final SiteRepository siteRepository;
    private final PasswordEncoder passwordEncoder;

    public DemoDataSeeder(
            UserRepository userRepository,
            RoleRepository roleRepository,
            CustomerRepository customerRepository,
            EngineerRepository engineerRepository,
            SiteRepository siteRepository,
            PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.roleRepository = roleRepository;
        this.customerRepository = customerRepository;
        this.engineerRepository = engineerRepository;
        this.siteRepository = siteRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        ensureDemoCustomerAndEngineer();
        ensureDemoCustomerSite();
        seedUser("admin@keystone.local", "Admin", "User", "ADMIN", null, null);
        seedUser("manager@keystone.local", "Manager", "User", "MANAGER", null, null);
        seedUser("dispatcher@keystone.local", "Dispatcher", "User", "DISPATCHER", null, null);

        Engineer engineer = engineerRepository.findAll().stream()
                .filter(e -> "tech@keystone.local".equalsIgnoreCase(e.getEmail()))
                .findFirst()
                .orElseGet(() -> engineerRepository.findAll().stream().findFirst().orElse(null));

        Customer customer = customerRepository.findAll().stream()
                .filter(c -> DEMO_CUSTOMER_NAME.equals(c.getCompanyName()))
                .findFirst()
                .orElseGet(() -> customerRepository.findAll().stream().findFirst().orElse(null));

        seedUser("tech@keystone.local", "Tech", "User", "TECHNICIAN", null,
                engineer != null ? engineer.getId() : null);
        seedUser("customer@keystone.local", "Customer", "User", "CUSTOMER",
                customer != null ? customer.getId() : null, null);

        log.info("Demo users ready (password Password1!): admin/manager/dispatcher/tech/customer @keystone.local");
    }

    private void ensureDemoCustomerAndEngineer() {
        if (customerRepository.findAll().stream()
                .noneMatch(c -> DEMO_CUSTOMER_NAME.equals(c.getCompanyName()))) {
            Customer customer = new Customer();
            customer.setCompanyName(DEMO_CUSTOMER_NAME);
            customer.setContactPerson("Jane Customer");
            customer.setEmail("customer@keystone.local");
            customer.setPhone("555-0100");
            customer.setAddress("100 Demo Street");
            customerRepository.save(customer);
        }

        if (engineerRepository.findAll().stream()
                .noneMatch(e -> "tech@keystone.local".equalsIgnoreCase(e.getEmail()))) {
            Engineer engineer = new Engineer();
            engineer.setFirstName("Tech");
            engineer.setLastName("User");
            engineer.setEmail("tech@keystone.local");
            engineer.setPhone("555-0200");
            engineer.setSpecialization("HVAC");
            engineerRepository.save(engineer);
        }
    }

    /**
     * Idempotent: creates "Acme HQ" only when the demo customer has zero sites.
     */
    private void ensureDemoCustomerSite() {
        Customer customer = customerRepository.findAll().stream()
                .filter(c -> DEMO_CUSTOMER_NAME.equals(c.getCompanyName()))
                .findFirst()
                .orElse(null);
        if (customer == null || customer.getId() == null) {
            return;
        }

        if (!siteRepository.findByCustomerId(customer.getId()).isEmpty()) {
            return;
        }

        Site site = new Site();
        site.setCustomer(customer);
        site.setSiteName(DEMO_SITE_NAME);
        site.setAddress("100 Demo Street");
        site.setCity("Springfield");
        site.setState("IL");
        site.setPincode("62701");
        siteRepository.save(site);
        log.info("Seeded demo site '{}' for customer '{}'", DEMO_SITE_NAME, DEMO_CUSTOMER_NAME);
    }

    private void seedUser(
            String email,
            String firstName,
            String lastName,
            String roleName,
            Long customerId,
            Long engineerId) {

        if (userRepository.existsByEmail(email)) {
            return;
        }

        Role role = roleRepository.findByName(roleName)
                .orElseThrow(() -> new IllegalStateException("Missing role: " + roleName));

        User user = new User();
        user.setFirstName(firstName);
        user.setLastName(lastName);
        user.setEmail(email);
        user.setPassword(passwordEncoder.encode(DEMO_PASSWORD));
        user.setPhone("555-0000");
        user.setEnabled(true);
        user.setRole(role);

        if (customerId != null) {
            customerRepository.findById(customerId).ifPresent(user::setCustomer);
        }
        if (engineerId != null) {
            engineerRepository.findById(engineerId).ifPresent(user::setEngineer);
        }

        userRepository.save(user);
    }
}
