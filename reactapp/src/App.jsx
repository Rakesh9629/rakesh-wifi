import React, { useEffect, useState } from "react";
import { fetchAllNetworks, addNetwork, fetchByType, deleteNetwork } from "./services/api";
import AddNetwork from "./components/AddNetwork";
import NetworkList from "./components/NetworkList";
import "./App.css";

function App() {
    const [networks, setNetworks] = useState([]);
    const [filterType, setFilterType] = useState("All");

    const fetchNetworks = async () => {
        if (filterType === "All") {
            const data = await fetchAllNetworks();
            setNetworks(data);
        } else {
            const data = await fetchByType(filterType);
            setNetworks(data);
        }
    };

    useEffect(() => {
        fetchNetworks();
    }, [filterType]);

    const handleAdd = async (network) => {
        await addNetwork(network);
        fetchNetworks();
    };

    const handleDelete = async (id) => {
        await deleteNetwork(id);
        fetchNetworks();
    };

    const handleFilterClick = (type) => {
        setFilterType(type);
    };

    return (
        <div className="App">
            <h1>WiFi Network Management</h1>
            
            <div>
                <button onClick={() => handleFilterClick("All")}>All</button>
                <button onClick={() => handleFilterClick("Public")}>Public</button>
                <button onClick={() => handleFilterClick("Private")}>Private</button>
                <button onClick={() => handleFilterClick("Enterprise")}>Enterprise</button>
            </div>

            <AddNetwork onAdd={handleAdd} />
            <NetworkList networks={networks} onDelete={handleDelete} />
        </div>
    );
}

export default App;