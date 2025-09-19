import React from "react";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import "@testing-library/jest-dom";
import App from "../App";

// ✅ Mock API services
jest.mock("../services/api", () => ({
  fetchAllNetworks: jest.fn(),
  addNetwork: jest.fn(),
  deleteNetwork: jest.fn(),
  updateNetworkStatus: jest.fn(),
  fetchByType: jest.fn(),
}));

import {
  fetchAllNetworks,
  addNetwork,
  deleteNetwork,
  updateNetworkStatus,
  fetchByType,
} from "../services/api";

describe("WiFi Network Management System", () => {
  const mockNetworks = [
    { id: 1, networkName: "Home WiFi", ssid: "home123", type: "Private", signalStrength: 75, maxDevices: 10 },
    { id: 2, networkName: "Office WiFi", ssid: "office123", type: "Enterprise", signalStrength: 50, maxDevices: 20 },
  ];

  beforeEach(() => {
    jest.clearAllMocks();
  });

  // ---------- Header ----------
  test("renders header title", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    expect(await screen.findByRole("heading", { name: /wifi network management/i })).toBeInTheDocument();
  });

  // ---------- Empty State ----------
  test("renders empty state when no networks", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    expect(await screen.findByText(/no wifi networks found/i)).toBeInTheDocument();
  });

  // ---------- List Rendering ----------
  test("renders list of networks", async () => {
    fetchAllNetworks.mockResolvedValueOnce(mockNetworks);
    render(<App />);
    expect(await screen.findByText("Home WiFi")).toBeInTheDocument();
    expect(screen.getByText("Office WiFi")).toBeInTheDocument();
  });

  // ---------- Add Network ----------
  test("adds a new network", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    addNetwork.mockResolvedValueOnce({});
    render(<App />);

    fireEvent.change(screen.getByPlaceholderText("Network Name"), {
      target: { value: "New WiFi" },
    });
    fireEvent.change(screen.getByPlaceholderText("SSID"), {
      target: { value: "newwifi123" },
    });
    fireEvent.change(screen.getByDisplayValue("Public"), {
      target: { value: "Private" },
    });
    fireEvent.change(screen.getByPlaceholderText("Signal Strength (1-100)"), {
      target: { value: "80" },
    });
    fireEvent.change(screen.getByPlaceholderText("Max Devices"), {
      target: { value: "15" },
    });

    fireEvent.click(screen.getByRole("button", { name: /add/i }));

    await waitFor(() =>
      expect(addNetwork).toHaveBeenCalledWith(
        expect.objectContaining({
          networkName: "New WiFi",
          ssid: "newwifi123",
          type: "Private",
          signalStrength: "80",
          maxDevices: "15",
        })
      )
    );
  });

  // ---------- Delete ----------
  test("deletes a network", async () => {
    fetchAllNetworks.mockResolvedValueOnce(mockNetworks);
    deleteNetwork.mockResolvedValueOnce({});
    render(<App />);

    const deleteBtns = await screen.findAllByRole("button", { name: /delete/i });
    fireEvent.click(deleteBtns[0]);

    await waitFor(() => expect(deleteNetwork).toHaveBeenCalledWith(1));
  });

  // ---------- Filtering ----------
  test("filters networks by type", async () => {
    fetchAllNetworks.mockResolvedValueOnce(mockNetworks);
    fetchByType.mockResolvedValueOnce([mockNetworks[0]]);
    render(<App />);

    const filterBtn = await screen.findByRole("button", { name: /private/i });
    fireEvent.click(filterBtn);

    await waitFor(() => expect(fetchByType).toHaveBeenCalledWith("Private"));
  });

  // ---------- Input Behavior ----------
  test("typing updates network name", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    const input = await screen.findByPlaceholderText("Network Name");
    fireEvent.change(input, { target: { value: "Test WiFi" } });
    expect(input).toHaveValue("Test WiFi");
  });

  test("typing updates SSID field", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    const input = await screen.findByPlaceholderText("SSID");
    fireEvent.change(input, { target: { value: "myssid" } });
    expect(input).toHaveValue("myssid");
  });

  test("typing updates signal strength field", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    const input = await screen.findByPlaceholderText("Signal Strength (1-100)");
    fireEvent.change(input, { target: { value: "60" } });
    expect(input).toHaveValue(60);
  });

  test("typing updates max devices field", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    const input = await screen.findByPlaceholderText("Max Devices");
    fireEvent.change(input, { target: { value: "12" } });
    expect(input).toHaveValue(12);
  });

  // ---------- Dropdown ----------
  test("renders default dropdown value Public", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    expect(await screen.findByDisplayValue("Public")).toBeInTheDocument();
  });

  test("changing dropdown updates type", async () => {
    fetchAllNetworks.mockResolvedValueOnce([]);
    render(<App />);
    const select = await screen.findByDisplayValue("Public");
    fireEvent.change(select, { target: { value: "Enterprise" } });
    expect(select).toHaveValue("Enterprise");
  });
  // ---------- Delete Button Rendering ----------
  test("renders delete button for each network", async () => {
    fetchAllNetworks.mockResolvedValueOnce(mockNetworks);
    render(<App />);
    const deleteBtns = await screen.findAllByRole("button", { name: /delete/i });
    expect(deleteBtns).toHaveLength(2);
  });
});
