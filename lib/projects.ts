export type CodeBlock = { title: string; language: string; code: string; note?: string };

export type Project = {
  slug: string;
  title: string;
  tagline: string;
  summary: string;
  tags: string[];
  version: string;
  facts: { label: string; value: string }[];
  links: { maven: string; source: string; demo: string };
  teaser: string;
  why: string;
  features: { title: string; text: string }[];
  install: CodeBlock[];
  usage: CodeBlock[];
  config: { key: string; defaultValue: string; description: string }[];
  flow: string[];
  notes: string[];
};

const GITHUB = "https://github.com/V4run-Sharma";
const CENTRAL = "https://central.sonatype.com/artifact/io.github.v4run-sharma";

export const projects: Project[] = [
  {
    slug: "redis-ratelimiter",
    title: "Spring Boot Redis RateLimiter Starter",
    tagline: "Annotation-driven rate limiting for Spring Boot, backed by Redis.",
    summary:
      "A lightweight starter for method-level throttling inside your services. Add @RateLimit, point it at Redis, and get HTTP 429 responses, Retry-After headers and Micrometer metrics with no manual AOP wiring.",
    tags: ["Java", "Spring Boot", "Redis", "AOP", "Micrometer", "Maven Central"],
    version: "2.1.0",
    facts: [
      { label: "Latest version", value: "2.1.0" },
      { label: "Java", value: "17+" },
      { label: "Spring Boot", value: "3.x and 4.x" },
      { label: "License", value: "Apache 2.0" },
    ],
    links: {
      maven: `${CENTRAL}/spring-boot-starter-redis-ratelimiter`,
      source: `${GITHUB}/spring-boot-starter-redis-ratelimiter`,
      demo: `${GITHUB}/RedisRateLimiterDemo`,
    },
    teaser: `@RateLimit(
  name = "invoice-create",
  scope = RateLimitScope.USER,
  limit = 10,
  duration = 1,
  timeUnit = TimeUnit.MINUTES
)
public String createInvoice(String accountId) { ... }`,
    why: "In distributed systems, not all limits belong at the edge. Internal service methods often need their own protection based on business keys, tenants, users or operation type. This starter standardizes method-level rate limiting so teams avoid duplicating AOP, Redis keying logic, HTTP handling and metrics wiring in every service. It complements API gateway limits rather than replacing them.",
    features: [
      { title: "@RateLimit annotation", text: "Method-level and class-level throttling. A class-level annotation covers every public method." },
      { title: "GLOBAL, IP and USER scopes", text: "Built-in scopes as a type-safe enum, so an unknown scope fails the build." },
      { title: "Stackable limits", text: "Combine per-IP and per-user limits on the same method. The first denial stops the call." },
      { title: "Redis fixed window", text: "Implemented with INCR and a TTL. No Lua scripts to maintain." },
      { title: "Proper HTTP 429", text: "RFC 7807 ProblemDetail body, with optional Retry-After and RateLimit-* headers." },
      { title: "Pluggable strategies", text: "Custom key resolvers and policy providers for tenants, API keys or dynamic limits." },
      { title: "Fail-open or fail-closed", text: "Choose what happens when Redis is unavailable." },
      { title: "Micrometer metrics", text: "Counters for allowed, blocked and error outcomes, plus an evaluation latency timer." },
    ],
    install: [
      {
        title: "Maven",
        language: "xml",
        code: `<dependency>
  <groupId>io.github.v4run-sharma</groupId>
  <artifactId>spring-boot-starter-redis-ratelimiter</artifactId>
  <version>2.1.0</version>
</dependency>`,
      },
      {
        title: "Gradle",
        language: "gradle",
        code: `implementation("io.github.v4run-sharma:spring-boot-starter-redis-ratelimiter:2.1.0")`,
      },
    ],
    usage: [
      {
        title: "Point it at Redis",
        language: "yaml",
        code: `spring:
  data:
    redis:
      host: localhost
      port: 6379`,
      },
      {
        title: "Protect a method",
        language: "java",
        code: `@Service
public class BillingService {

  @RateLimit(
      name = "invoice-create",
      scope = RateLimitScope.GLOBAL,
      limit = 10,
      duration = 1,
      timeUnit = TimeUnit.MINUTES
  )
  public String createInvoice(String accountId) {
    return "ok";
  }
}`,
      },
      {
        title: "Stack per-IP and per-user limits",
        language: "java",
        code: `@RateLimit(name = "orders-per-ip", scope = RateLimitScope.IP,
           limit = 100, duration = 1, timeUnit = TimeUnit.MINUTES)
@RateLimit(name = "orders-per-user", scope = RateLimitScope.USER,
           limit = 20, duration = 1, timeUnit = TimeUnit.MINUTES)
public Order createOrder(OrderRequest request) { ... }`,
        note: "Per-IP limits catch one source hammering many accounts. Per-user limits catch one account spread across many IPs.",
      },
      {
        title: "What a blocked call returns",
        language: "json",
        code: `HTTP 429 Too Many Requests
{
  "title": "Rate limit exceeded",
  "status": 429,
  "name": "invoice-create",
  "limit": 10,
  "windowSeconds": 60,
  "retryAfterSeconds": 34
}`,
      },
    ],
    config: [
      { key: "ratelimiter.enabled", defaultValue: "true", description: "Master toggle for auto-configuration." },
      { key: "ratelimiter.redis-key-prefix", defaultValue: "ratelimiter", description: "Prefix for Redis bucket keys." },
      { key: "ratelimiter.fail-open", defaultValue: "false", description: "Allow requests when Redis is unavailable." },
      { key: "ratelimiter.include-http-headers", defaultValue: "true", description: "Add Retry-After and RateLimit-* headers to 429 responses." },
      { key: "ratelimiter.metrics-enabled", defaultValue: "true", description: "Record Micrometer metrics when a registry is present." },
    ],
    flow: [
      "An AOP interceptor finds one or more @RateLimit annotations on the called method or class.",
      "The policy provider resolves the limit and window; the key resolver builds the Redis key from scope, caller and operation.",
      "RedisRateLimiter increments the window counter with INCR and sets a TTL.",
      "If the limit is not exceeded, the method runs. Otherwise a RateLimitExceededException is mapped to HTTP 429.",
    ],
    notes: [
      "Works through Spring AOP proxies, so calls within the same class (this.method()) are not rate limited.",
      "IP and USER scopes need an HTTP request bound to the thread. Behind a proxy, enable server.forward-headers-strategy=native so the real client address is used.",
      "IPv6 clients are grouped by /64 prefix so one client can't dodge limits by rotating addresses.",
      "CI runs the starter inside real Spring Boot 3.5 and 4.1 apps, with Testcontainers-backed integration tests.",
    ],
  },
  {
    slug: "correlation-id",
    title: "Spring Boot Correlation ID Starter",
    tagline: "End-to-end request tracing through your logs, with zero code.",
    summary:
      "A lightweight starter that generates a correlation ID for every incoming request, puts it in the logging MDC, returns it in the response, and carries it across downstream HTTP calls and async threads.",
    tags: ["Java", "Spring Boot", "MDC", "WebClient", "RestTemplate", "Maven Central"],
    version: "0.1.1",
    facts: [
      { label: "Latest version", value: "0.1.1" },
      { label: "Java", value: "17+" },
      { label: "Spring Boot", value: "3.x" },
      { label: "License", value: "Apache 2.0" },
    ],
    links: {
      maven: `${CENTRAL}/spring-boot-starter-correlation-id`,
      source: `${GITHUB}/spring-boot-starter-correlation-id`,
      demo: `${GITHUB}/CorrelationIdDemo`,
    },
    teaser: `12:01:45.123 [7f3a2c91-9b2d-4e8a-a0f4-1c3f8a9d21aa]
  INFO  OrderService - Processing order
12:01:45.140 [7f3a2c91-9b2d-4e8a-a0f4-1c3f8a9d21aa]
  INFO  PaymentClient - Calling payment service`,
    why: "In microservices, a single user request often spans multiple services and threads. A correlation ID lets you trace one request across services, correlate logs across systems, debug production issues faster and give support teams a single request identifier. This starter standardizes that handling so teams don't reimplement it in every service. It complements OpenTelemetry, Zipkin and Jaeger rather than replacing them.",
    features: [
      { title: "Automatic generation", text: "Reads X-Correlation-Id from incoming requests and generates one when it's missing." },
      { title: "MDC integration", text: "Stores the ID in SLF4J MDC so every log line can carry it." },
      { title: "Response header", text: "Adds the correlation ID to the HTTP response, so callers can quote it." },
      { title: "Outgoing propagation", text: "RestTemplate and WebClient forward the ID to downstream services automatically." },
      { title: "Async MDC propagation", text: "Context survives @Async methods and Spring Boot's default task executors." },
      { title: "Zero-code setup", text: "Spring Boot auto-configuration with optional dependencies. It doesn't force a web or reactive stack." },
    ],
    install: [
      {
        title: "Maven",
        language: "xml",
        code: `<dependency>
  <groupId>io.github.v4run-sharma</groupId>
  <artifactId>spring-boot-starter-correlation-id</artifactId>
  <version>0.1.1</version>
</dependency>`,
      },
    ],
    usage: [
      {
        title: "Add the ID to your log pattern",
        language: "xml",
        code: `<pattern>
  %d{HH:mm:ss.SSS} [%X{correlationId}] %-5level %logger - %msg%n
</pattern>`,
        note: "That's the only change needed. IDs are generated and propagated automatically.",
      },
      {
        title: "RestTemplate propagation",
        language: "java",
        code: `@Autowired
private RestTemplate restTemplate;

public void callDownstream() {
    restTemplate.getForObject("http://downstream-service/api", String.class);
    // outgoing request carries X-Correlation-Id automatically
}`,
      },
      {
        title: "WebClient propagation",
        language: "java",
        code: `@Autowired
private WebClient.Builder webClientBuilder;

public Mono<String> callDownstream() {
    return webClientBuilder.build()
        .get()
        .uri("http://downstream-service/api")
        .retrieve()
        .bodyToMono(String.class);
}`,
        note: "If you define your own WebClient.Builder, add the filter manually.",
      },
      {
        title: "Async work keeps its context",
        language: "java",
        code: `@Async
public void processAsync() {
    log.info("Running async task"); // still logs the correlation ID
}`,
        note: "For a custom ThreadPoolTaskExecutor, call executor.setTaskDecorator(new MdcTaskDecorator()).",
      },
    ],
    config: [
      { key: "correlation-id.header-name", defaultValue: "X-Correlation-Id", description: "HTTP header used for correlation." },
      { key: "correlation-id.generate-if-missing", defaultValue: "true", description: "Generate a new ID when the request has none." },
      { key: "correlation-id.mdc-key", defaultValue: "correlationId", description: "MDC key used in log patterns." },
    ],
    flow: [
      "A servlet filter reads the correlation header from the incoming request, or generates a new ID.",
      "The ID is stored in MDC, so application logs include it, and is added to the HTTP response.",
      "Application code calls other services through RestTemplate or WebClient, which forward the header.",
      "@Async work and default executors copy the MDC context onto their worker threads.",
    ],
    notes: [
      "Not a replacement for distributed tracing. It gives lightweight, log-based correlation and doesn't produce spans. Use OpenTelemetry for those.",
      "Async propagation covers Spring-managed executors by default. Custom executors need the TaskDecorator set manually.",
      "Designed for servlet-based applications, with optional WebFlux support.",
    ],
  },
];

export const getProject = (slug: string) =>
  projects.find((p) => p.slug === slug);
