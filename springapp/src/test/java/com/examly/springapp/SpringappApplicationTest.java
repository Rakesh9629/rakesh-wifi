package com.examly.springapp;

import static org.springframework.security.test.web.servlet.request.SecurityMockMvcRequestPostProcessors.jwt;
import java.io.File;
import org.junit.jupiter.api.MethodOrderer;
import org.junit.jupiter.api.Order;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.TestMethodOrder;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.context.ActiveProfiles;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.junit.jupiter.api.Assertions.fail;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.result.MockMvcResultHandlers.print;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.springframework.test.web.servlet.request.MockMvcRequestBuilders;
import org.springframework.test.web.servlet.result.MockMvcResultMatchers;

@ActiveProfiles("test")
@TestMethodOrder(MethodOrderer.OrderAnnotation.class)
@SpringBootTest(classes = SpringappApplication.class)
@AutoConfigureMockMvc
class SpringappNetworkTests {

    @Autowired
    private MockMvc mockMvc;

    // ---------- Core API Tests ----------

    @Order(1)
    @Test
    void AddNetworkReturns200() throws Exception {
        String networkData = """
                {
                    "networkName": "Office WiFi",
                    "ssid": "Office123",
                    "type": "Private",
                    "signalStrength": 85,
                    "maxDevices": 50
                }
                """;

        mockMvc.perform(MockMvcRequestBuilders.post("/api/networks/addNetwork")
                        .with(jwt())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(networkData)
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andExpect(jsonPath("$.networkName").value("Office WiFi"))
                .andExpect(jsonPath("$.ssid").value("Office123"))
                .andReturn();
    }

    @Order(2)
    @Test
    void GetAllNetworksReturnsArray() throws Exception {
        mockMvc.perform(get("/api/networks/allNetworks")
                        .with(jwt())
                        .accept(MediaType.APPLICATION_JSON))
                .andDo(print())
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andReturn();
    }

    @Order(3)
    @Test
    void GetNetworksByTypeReturns200() throws Exception {
        mockMvc.perform(get("/api/networks/byType")
                        .with(jwt())
                        .param("type", "Private")
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$[0].networkName").exists())
                .andReturn();
    }

    @Order(4)
    @Test
    void GetNetworksSortedBySignalReturns200() throws Exception {
        mockMvc.perform(get("/api/networks/sortedBySignal")
                        .with(jwt())
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$").isArray())
                .andReturn();
    }

    @Order(5)
    @Test
    void DeleteNetworkReturns200() throws Exception {
        // First add a new network to delete
        String networkData = """
                {
                    "networkName": "Temp WiFi",
                    "ssid": "Temp123",
                    "type": "Public",
                    "signalStrength": 60,
                    "maxDevices": 10
                }
                """;

        String response = mockMvc.perform(MockMvcRequestBuilders.post("/api/networks/addNetwork")
                        .with(jwt())
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(networkData)
                        .accept(MediaType.APPLICATION_JSON))
                .andExpect(MockMvcResultMatchers.status().isOk())
                .andReturn()
                .getResponse()
                .getContentAsString();

        // Extract ID from response
        Long id = com.fasterxml.jackson.databind.JsonNode.class
                .cast(new com.fasterxml.jackson.databind.ObjectMapper().readTree(response))
                .get("id").asLong();

        // Now delete it
        mockMvc.perform(MockMvcRequestBuilders.delete("/api/networks/" + id)
                        .with(jwt()))
                .andExpect(status().isOk())
                .andReturn();
    }

    // ---------- Project Structure Tests ----------

    @Test
    void ControllerDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/controller";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void NetworkControllerFileExists() {
        String filePath = "src/main/java/com/examly/springapp/controller/NetworkController.java";
        File file = new File(filePath);
        assertTrue(file.exists() && file.isFile());
    }

    @Test
    void ModelDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/model";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void NetworkModelFileExists() {
        String filePath = "src/main/java/com/examly/springapp/model/Network.java";
        File file = new File(filePath);
        assertTrue(file.exists() && file.isFile());
    }

    @Test
    void RepositoryDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/repository";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void ServiceDirectoryExists() {
        String directoryPath = "src/main/java/com/examly/springapp/service";
        File directory = new File(directoryPath);
        assertTrue(directory.exists() && directory.isDirectory());
    }

    @Test
    void NetworkServiceClassExists() {
        checkClassExists("com.examly.springapp.service.NetworkService");
    }

    @Test
    void NetworkModelClassExists() {
        checkClassExists("com.examly.springapp.model.Network");
    }

    @Test
    void NetworkModelHasNetworkNameField() {
        checkFieldExists("com.examly.springapp.model.Network", "networkName");
    }

    @Test
    void NetworkModelHasSsidField() {
        checkFieldExists("com.examly.springapp.model.Network", "ssid");
    }

    @Test
    void NetworkModelHasTypeField() {
        checkFieldExists("com.examly.springapp.model.Network", "type");
    }

    @Test
    void NetworkModelHasSignalStrengthField() {
        checkFieldExists("com.examly.springapp.model.Network", "signalStrength");
    }

    @Test
    void NetworkModelHasMaxDevicesField() {
        checkFieldExists("com.examly.springapp.model.Network", "maxDevices");
    }

    @Test
    void NetworkRepoExtendsJpaRepository() {
        checkClassImplementsInterface("com.examly.springapp.repository.NetworkRepository",
                "org.springframework.data.jpa.repository.JpaRepository");
    }

    // ---------- Helpers ----------

    private void checkClassExists(String className) {
        try {
            Class.forName(className);
        } catch (ClassNotFoundException e) {
            fail("Class " + className + " does not exist.");
        }
    }

    private void checkFieldExists(String className, String fieldName) {
        try {
            Class<?> clazz = Class.forName(className);
            clazz.getDeclaredField(fieldName);
        } catch (ClassNotFoundException | NoSuchFieldException e) {
            fail("Field " + fieldName + " in class " + className + " does not exist.");
        }
    }

    private void checkClassImplementsInterface(String className, String interfaceName) {
        try {
            Class<?> clazz = Class.forName(className);
            Class<?> interfaceClazz = Class.forName(interfaceName);
            assertTrue(interfaceClazz.isAssignableFrom(clazz));
        } catch (ClassNotFoundException e) {
            fail("Class " + className + " or interface " + interfaceName + " does not exist.");
        }
    }
}
