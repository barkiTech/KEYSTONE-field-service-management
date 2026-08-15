# Build KEYSTONE backend for Render (Docker context = backend/)
FROM eclipse-temurin:21-jdk AS build
WORKDIR /app

COPY .mvn/ .mvn/
COPY mvnw pom.xml ./
RUN chmod +x mvnw
RUN ./mvnw -B -DskipTests dependency:go-offline

COPY src ./src
RUN ./mvnw -B -DskipTests package

FROM eclipse-temurin:21-jre
WORKDIR /app

COPY --from=build /app/target/backend-0.0.1-SNAPSHOT.jar app.jar

# Render injects PORT (default often 10000). App binds via server.port=${PORT:8080}.
EXPOSE 10000

ENTRYPOINT ["java", "-jar", "app.jar"]
