import React from "react";
import "../App.css";

const NetworkItem = ({ network, onDelete }) => {
    return (
        <div className="network-card">
            <h3>{network.networkName}</h3>
            <p>SSID: {network.ssid}</p>
            <p>Type: {network.type}</p>
            <p>Signal Strength: {network.signalStrength}</p>
            <p>Max Devices: {network.maxDevices}</p>
            <button onClick={() => onDelete(network.id)}>
                Delete
            </button>
        </div>
    );
};

export default NetworkItem;