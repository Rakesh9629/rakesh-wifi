import React from "react";
import NetworkItem from "./NetworkItem";
import "../App.css";

const NetworkList = ({ networks, onDelete }) => {
    if (!networks || networks.length === 0) {
        return <p>No WiFi networks found</p>;
    }

    return (
        <div className="network-list">
            {networks.map((net) => (
                <NetworkItem key={net.id} network={net} onDelete={onDelete} />
            ))}
        </div>
    );
};

export default NetworkList;