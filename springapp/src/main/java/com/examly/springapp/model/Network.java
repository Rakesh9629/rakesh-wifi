package com.examly.springapp.model;


import jakarta.persistence.*;

@Entity
public class Network {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String networkName;
    private String ssid;
    private String type;
    private int signalStrength;
    private int maxDevices;

    // Constructors
    public Network() {}

    public Network(String networkName, String ssid, String type, int signalStrength, int maxDevices) {
        this.networkName = networkName;
        this.ssid = ssid;
        this.type = type;
        this.signalStrength = signalStrength;
        this.maxDevices = maxDevices;
    }

    // Getters and Setters
    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getNetworkName() { return networkName; }
    public void setNetworkName(String networkName) { this.networkName = networkName; }

    public String getSsid() { return ssid; }
    public void setSsid(String ssid) { this.ssid = ssid; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public int getSignalStrength() { return signalStrength; }
    public void setSignalStrength(int signalStrength) { this.signalStrength = signalStrength; }

    public int getMaxDevices() { return maxDevices; }
    public void setMaxDevices(int maxDevices) { this.maxDevices = maxDevices; }
}
