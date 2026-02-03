package com.examly.springapp.util;

import java.util.regex.Pattern;

public class ValidationUtils {

    // SSID: 1–32 characters, alphanumeric and few allowed special chars
    private static final Pattern SSID_PATTERN =
            Pattern.compile("^[A-Za-z0-9 _.-]{1,32}$");

    // MAC Address: 6 pairs of hex digits separated by colons or hyphens
    private static final Pattern MAC_PATTERN =
            Pattern.compile("^([0-9A-Fa-f]{2}[:-]){5}([0-9A-Fa-f]{2})$");

    // IPv4 Address
    private static final Pattern IPV4_PATTERN =
            Pattern.compile("^(25[0-5]|2[0-4]\\d|1?\\d?\\d)(\\.(25[0-5]|2[0-4]\\d|1?\\d?\\d)){3}$");

    // Email
    private static final Pattern EMAIL_PATTERN =
            Pattern.compile("^[A-Za-z0-9+_.-]+@[A-Za-z0-9.-]+$");

    // Password: at least 8 characters (letters + digits + special)
    private static final Pattern PASSWORD_PATTERN =
            Pattern.compile("^(?=.*[A-Za-z])(?=.*\\d)(?=.*[@$!%*#?&])[A-Za-z\\d@$!%*#?&]{8,}$");

    // Channel range 1–165 (WiFi channels)
    public static boolean isValidChannel(int channel) {
        return channel >= 1 && channel <= 165;
    }

    // ✅ SSID validation
    public static boolean isValidSSID(String ssid) {
        return ssid != null && SSID_PATTERN.matcher(ssid).matches();
    }

    // ✅ MAC address validation
    public static boolean isValidMac(String macAddress) {
        return macAddress != null && MAC_PATTERN.matcher(macAddress).matches();
    }

    // ✅ IPv4 address validation
    public static boolean isValidIp(String ipAddress) {
        return ipAddress != null && IPV4_PATTERN.matcher(ipAddress).matches();
    }

    // ✅ Email validation
    public static boolean isValidEmail(String email) {
        return email != null && EMAIL_PATTERN.matcher(email).matches();
    }

    // ✅ Password complexity validation
    public static boolean isValidPassword(String password) {
        return password != null && PASSWORD_PATTERN.matcher(password).matches();
    }

    // ✅ Device name validation (3–100 chars)
    public static boolean isValidDeviceName(String name) {
        return name != null && name.length() >= 3 && name.length() <= 100;
    }

    // ✅ Simple non-empty string check
    public static boolean isNotEmpty(String value) {
        return value != null && !value.trim().isEmpty();
    }
}
