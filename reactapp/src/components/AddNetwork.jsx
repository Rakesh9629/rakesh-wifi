import React, { useState } from "react";
import "../App.css";

const AddNetwork = ({ onAdd }) => {
    const [networkName, setNetworkName] = useState("");
    const [ssid, setSsid] = useState("");
    const [type, setType] = useState("Public");
    const [signalStrength, setSignalStrength] = useState("");
    const [maxDevices, setMaxDevices] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();
        if (!networkName || !ssid || !signalStrength || !maxDevices) return;

        const newNetwork = {
            networkName,
            ssid,
            type,
            signalStrength,
            maxDevices,
        };

        onAdd(newNetwork);
        setNetworkName("");
        setSsid("");
        setType("Public");
        setSignalStrength("");
        setMaxDevices("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Network Name"
                value={networkName}
                onChange={(e) => setNetworkName(e.target.value)}
            />
            <input
                type="text"
                placeholder="SSID"
                value={ssid}
                onChange={(e) => setSsid(e.target.value)}
            />
            <select
                value={type}
                onChange={(e) => setType(e.target.value)}
            >
                <option value="Public">Public</option>
                <option value="Private">Private</option>
                <option value="Enterprise">Enterprise</option>
            </select>
            <input
                type="number"
                placeholder="Signal Strength (1-100)"
                value={signalStrength}
                onChange={(e) => setSignalStrength(e.target.value)}
            />
            <input
                type="number"
                placeholder="Max Devices"
                value={maxDevices}
                onChange={(e) => setMaxDevices(e.target.value)}
            />
            <button type="submit">Add</button>
        </form>
    );
};

export default AddNetwork;