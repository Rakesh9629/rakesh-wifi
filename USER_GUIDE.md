# WiFi Network Management System - User Guide

## Overview
This is a comprehensive enterprise-grade WiFi network management system that helps administrators manage WiFi networks, access points, and connected devices across multiple buildings and locations. Built with modern technologies including React 18, Spring Boot 3, and MySQL, the system provides real-time monitoring, advanced security features, and intuitive user interfaces.

## Getting Started

### Landing Page
When you first visit the system, you'll see a beautiful animated landing page featuring:
- **Animated Title**: Interactive letter-by-letter animations with hover effects
- **Modern Design**: Gradient backgrounds with floating animations
- **Two Action Buttons**:
  - **Get Started - Register**: Create a new account
  - **Login to Dashboard**: Access your existing account

### Authentication

#### Registration Page
- **Professional Design**: Glassmorphism UI with gradient backgrounds
- **Left Panel**: Feature highlights (Secure Access, Team Collaboration, Easy Setup)
- **Registration Form**:
  - First Name & Last Name
  - Email Address
  - Password & Confirm Password
  - Account Type (End User / Administrator)
- **Animated Elements**: Smooth entrance animations and hover effects

#### Login Page
- **Split-Screen Design**: 
  - Left: Large WiFi logo with "Secure Network Management" tagline
  - Right: Login form with email and password
- **Modern UI**: Glassmorphism card with gradient buttons
- **Responsive**: Adapts to mobile and desktop screens

---

## For Administrators

### 1. Network Planning (Create Networks)
**Location**: Admin Dashboard → Networks

**Purpose**: Create different WiFi networks for different security levels

**How to Use**:
1. Click "Add Network"
2. Enter SSID (e.g., "CompanyName-Staff", "CompanyName-Guest")
3. Choose Security Type:
   - **WPA3**: Highest security (for staff/sensitive data)
   - **WPA2**: Standard security (for general use)
   - **Open**: No password (for guest WiFi)
4. Set password (if not Open)
5. Configure channel, max devices, session timeout
6. Click "Create"

**Real-World Example**:
- Create "TechCorp-Staff" (WPA3) for employees
- Create "TechCorp-Guest" (Open) for visitors
- Create "TechCorp-IoT" (WPA2) for printers/cameras

---

### 2. Coverage Mapping (Deploy Access Points)
**Location**: Admin Dashboard → Access Points

**Purpose**: Place WiFi routers strategically across buildings for full coverage

**How to Use**:
1. Click "Add Access Point"
2. Enter device name (e.g., "AP-BuildingA-Floor1")
3. Enter MAC address and IP address
4. **Specify Location**:
   - Building: "Building A"
   - Floor: "1"
   - Room: "Conference Room A"
5. Add manufacturer and model info
6. Click "Add"

**Real-World Example**:
- AP-BuildingA-Floor1 → Building A, Floor 1, Main Lobby
- AP-BuildingA-Floor2 → Building A, Floor 2, Near Cafeteria
- AP-BuildingB-Floor1 → Building B, Floor 1, Reception

**Coverage Strategy**:
- Place 1 access point per floor for small buildings
- Place 1 access point per 50-100 meters for large areas
- Check signal strength indicator (shown on each AP card)

---

### 3. Device Management (Control Access)
**Location**: Admin Dashboard → Devices

**Purpose**: Approve/reject which devices can connect to your networks

**How to Use**:
1. Users register their devices (laptop, phone, tablet)
2. Admin sees pending devices with status "PENDING"
3. Click "Approve" to allow device access
4. Click delete icon to reject/remove device

**Real-World Example**:
- Employee registers "John's Laptop" → Admin approves → Can connect
- Unknown device appears → Admin rejects → Cannot connect
- Employee leaves company → Admin deletes their devices

**Security Benefits**:
- Only approved devices can connect
- Track all devices on network
- Quickly remove unauthorized devices

---

### 4. Network Monitoring (Enhanced)
**Location**: Admin Dashboard → Network Monitoring

**Purpose**: Track network performance and connected devices in real-time with comprehensive monitoring dashboard

**What You See**:

#### Statistics Cards (Top Row)
- **Active Networks**: Shows X/Y format (active/total)
- **Online Access Points**: Shows online/total access points
- **Connected Devices**: Total devices currently connected
- **Network Alerts**: Number of active alerts requiring attention

#### Network Status Panel (Left)
- All networks with their SSID names
- Active/Inactive status with color-coded badges
- Device count per network (current/maximum capacity)
- Number of access points per network
- Real-time updates every 5 seconds

#### Access Points Status Panel (Right)
- Complete list of all access points
- Online/Offline status with visual indicators:
  - ✅ Green checkmark for ONLINE
  - ❌ Red X for OFFLINE
- Location details (Building, Floor, Room)
- Signal strength percentage
- Number of connected devices per AP

#### Network Alerts & Issues Panel (Bottom)
- **Automatic Alert Generation**:
  - Networks near capacity (>90% full) - Yellow warning
  - Offline access points - Red critical alert
- Color-coded severity levels
- Location information for quick troubleshooting
- Timestamp for each alert

**Use Cases**:
- ✅ Check if access points are working (visual status indicators)
- ✅ See how many devices are connected (per network and per AP)
- ✅ Identify network congestion (automatic alerts at 90% capacity)
- ✅ Troubleshoot connectivity issues (offline AP alerts with location)

**Auto-Refresh Intervals**:
- Network data: Every 5 seconds
- Access point data: Every 5 seconds
- Statistics: Every 5 seconds
- Alerts: Every 10 seconds

---

### 5. Analytics Dashboard
**Location**: Admin Dashboard → Analytics

**Purpose**: View usage patterns and make data-driven decisions

**Metrics Available**:
- Peak usage hours
- Bandwidth consumption
- Most used networks
- Device connection trends
- Export reports as CSV

**Business Decisions**:
- Add more access points in high-traffic areas
- Upgrade bandwidth during peak hours
- Plan network capacity for future growth

---

### 6. Security Center
**Location**: Admin Dashboard → Security

**Purpose**: Create security policies and monitor threats

**How to Use**:
1. Click "Add Policy"
2. Create policies like:
   - "Block unauthorized devices"
   - "Require WPA3 for staff network"
   - "Guest WiFi time limit: 2 hours"
3. Monitor security incidents
4. View threat alerts

---

## For End Users

### 1. Easy Connection (Connect to WiFi)
**Location**: End User Dashboard

**Purpose**: See available networks and connect easily

**How to Use**:
1. Login to your account
2. See list of available networks
3. Click "Connect" on desired network
4. Enter password (if required)
5. Check "Remember password" for auto-connect
6. Connected! Green indicator shows active connection

**Features**:
- Signal strength indicator (Excellent/Good/Fair/Weak)
- Security type shown (WPA3/WPA2/Open)
- Auto-connect to saved networks
- Switch between networks easily

---

### 2. Device Registration
**Location**: End User Dashboard → Register Device

**Purpose**: Register your personal devices for network access

**How to Use**:
1. Click "Register Device"
2. Enter device name (e.g., "My iPhone")
3. Enter MAC address (found in device settings)
4. Select device type (Laptop/Smartphone/Tablet)
5. Wait for admin approval
6. Once approved, device can connect automatically

**Finding MAC Address**:
- **Windows**: Settings → Network → Properties
- **Mac**: System Preferences → Network → Advanced
- **iPhone**: Settings → General → About → WiFi Address
- **Android**: Settings → About Phone → Status

---

### 3. Network Switching
**Location**: End User Dashboard

**Purpose**: Switch between different networks based on your needs

**Use Cases**:
- Connect to "Staff" network for work
- Switch to "Guest" network for personal browsing
- Use "IoT" network for smart devices

---

## System Architecture

```
┌─────────────────┐
│   Networks      │  (WiFi SSIDs: Staff, Guest, IoT)
│   (Database)    │
└────────┬────────┘
         │ broadcasted by
         ↓
┌─────────────────┐
│ Access Points   │  (Physical routers in buildings)
│   (Database)    │
└────────┬────────┘
         │ connects
         ↓
┌─────────────────┐
│    Devices      │  (User laptops, phones, tablets)
│   (Database)    │
└─────────────────┘
```

---

## Real-World Scenario

### Company: TechCorp (3 Buildings, 500 Employees)

**Step 1: Create Networks**
- TechCorp-Staff (WPA3, secure)
- TechCorp-Guest (Open, 2-hour limit)
- TechCorp-IoT (WPA2, for devices)

**Step 2: Deploy Access Points**
- Building A: 3 floors × 2 APs = 6 access points
- Building B: 2 floors × 2 APs = 4 access points
- Building C: 1 floor × 2 APs = 2 access points
- **Total: 12 access points**

**Step 3: Device Management**
- 500 employees × 2 devices (laptop + phone) = 1000 devices
- Admin approves employee devices
- Visitors auto-connect to Guest network

**Step 4: Monitor & Optimize**
- Analytics shows peak usage: 9 AM - 11 AM
- Building A Floor 2 has weak signal → Add 1 more AP
- Guest network heavily used → Increase bandwidth

---

## Benefits

### For IT Teams
✅ Centralized management of all WiFi infrastructure  
✅ Quick troubleshooting with real-time monitoring  
✅ Automated device approval workflow  
✅ Security policy enforcement  

### For Security Teams
✅ Control which devices can access network  
✅ Monitor unauthorized access attempts  
✅ Enforce security standards (WPA3)  
✅ Track all network activity  

### For Facilities
✅ Plan access point placement for optimal coverage  
✅ Track equipment location and status  
✅ Manage warranty and maintenance  

### For Employees
✅ Easy self-service device registration  
✅ Automatic connection to saved networks  
✅ Switch between networks seamlessly  
✅ No IT support needed for basic connectivity  

---

## Quick Start Guide

### First-Time Access
1. **Visit Landing Page**: Navigate to the application URL
2. **Create Account**: Click "Get Started - Register"
3. **Fill Registration Form**:
   - Enter your name and email
   - Create a strong password (min 8 characters)
   - Select account type (End User or Administrator)
4. **Login**: After registration, click "Login to Dashboard"
5. **Access Dashboard**: You'll be redirected based on your role

### Administrator First-Time Setup
1. **Login as Administrator** using your credentials
2. **Create Networks** (Admin Dashboard → Networks):
   - Create "Staff" network (WPA3, secure)
   - Create "Guest" network (Open or WPA2)
   - Create "IoT" network (WPA2) if needed
3. **Add Access Points** (Admin Dashboard → Access Points):
   - Add APs with specific locations (Building, Floor, Room)
   - Assign networks to access points
   - Monitor signal strength
4. **Approve Devices** (Admin Dashboard → Devices):
   - Review pending device registrations
   - Approve legitimate devices
   - Reject unauthorized devices
5. **Monitor Network Health** (Admin Dashboard → Network Monitoring):
   - Check statistics cards
   - Review network status
   - Monitor access point health
   - Address any alerts

### End User First-Time Setup
1. **Login as End User** using your credentials
2. **Register Devices** (End User Dashboard → Register Device):
   - Enter device name (e.g., "My Laptop")
   - Enter MAC address
   - Select device type
3. **Wait for Approval**: Admin will approve your device
4. **Connect to Networks**: Once approved, connect to available networks
5. **View Dashboard**: Monitor your connected devices and network status

---

## Support & Troubleshooting

### Common Issues

**"Cannot connect to network"**
- Check if device is approved by admin (status should be ACTIVE)
- Verify password is correct
- Check if network is active in Network Monitoring
- Ensure network hasn't reached max device capacity

**"Access point offline"**
- Check physical router power and connections
- Verify network cable connection
- Check Network Monitoring dashboard for offline alerts
- Review access point location and signal strength
- Restart access point from dashboard

**"Slow connection"**
- Check number of connected devices in Network Monitoring
- View analytics for network congestion
- Look for capacity warnings (>90% full)
- Consider adding more access points in congested areas
- Check if multiple APs are offline

**"Login issues"**
- Verify email and password are correct
- Password must be at least 8 characters
- Check if account has been created and approved
- Clear browser cache and cookies

**"Monitoring data not updating"**
- Check internet connection
- Refresh the page manually
- Auto-refresh runs every 5-10 seconds
- Check browser console for errors

**"Alerts not showing"**
- Alerts only appear when issues are detected
- Check if networks are near capacity (>90%)
- Check if any access points are offline
- Alerts refresh every 10 seconds

---

## Technical Details

### Frontend Stack
- **Framework**: React 18 with Vite
- **State Management**: TanStack Query (React Query) for server state
- **Styling**: Tailwind CSS with custom design system
- **Animations**: Framer Motion for smooth transitions
- **UI Components**: Custom component library (Button, Card, Input, Modal)
- **Icons**: Lucide React
- **Routing**: React Router v6
- **HTTP Client**: Axios

### Backend Stack
- **Framework**: Spring Boot 3
- **Database**: MySQL
- **ORM**: JPA/Hibernate
- **Security**: Spring Security with JWT
- **API Documentation**: Swagger/OpenAPI
- **Build Tool**: Maven

### Key Features
- **Authentication**: JWT-based with role-based access control (RBAC)
- **Real-time Updates**: Auto-refresh with configurable intervals
- **Data Persistence**: All data stored in MySQL database
- **Responsive Design**: Mobile-first approach, works on all devices
- **Modern UI/UX**: 
  - Glassmorphism effects
  - Gradient backgrounds
  - Smooth animations
  - Interactive hover states
  - Professional color schemes

### API Endpoints

#### Authentication
- `POST /api/auth/login` - User login
- `POST /api/auth/register` - User registration

#### Networks
- `GET /api/networks` - Get all networks
- `POST /api/networks` - Create network
- `PUT /api/networks/{id}` - Update network
- `DELETE /api/networks/{id}` - Delete network
- `GET /api/networks/active` - Get active networks

#### Access Points
- `GET /api/accesspoints` - Get all access points
- `POST /api/accesspoints` - Create access point
- `PUT /api/accesspoints/{id}` - Update access point
- `DELETE /api/accesspoints/{id}` - Delete access point
- `GET /api/accesspoints/network/{networkId}` - Get APs by network

#### Devices
- `GET /api/devices` - Get all devices
- `POST /api/devices/register` - Register device
- `POST /api/devices/{id}/approve` - Approve device
- `DELETE /api/devices/{id}` - Delete device
- `GET /api/devices/status/{status}` - Get devices by status

#### Monitoring (New)
- `GET /api/monitoring/stats` - Get overall statistics
- `GET /api/monitoring/networks` - Get network monitoring data
- `GET /api/monitoring/accesspoints` - Get AP monitoring data
- `GET /api/monitoring/alerts` - Get active alerts

#### Security Policies
- `GET /api/security/policies` - Get all policies
- `POST /api/security/policies` - Create policy
- `DELETE /api/security/policies/{id}` - Delete policy

---

## Roles & Permissions

| Feature | Administrator | Network Manager | Security Officer | End User |
|---------|--------------|-----------------|------------------|----------|
| Create Networks | ✅ | ✅ | ❌ | ❌ |
| Manage Access Points | ✅ | ✅ | ❌ | ❌ |
| Approve Devices | ✅ | ✅ | ✅ | ❌ |
| View Analytics | ✅ | ✅ | ✅ | ❌ |
| Network Monitoring | ✅ | ✅ | ✅ | ❌ |
| Security Policies | ✅ | ❌ | ✅ | ❌ |
| User Management | ✅ | ❌ | ❌ | ❌ |
| Connect to Networks | ✅ | ✅ | ✅ | ✅ |
| Register Devices | ✅ | ✅ | ✅ | ✅ |
| View Available Networks | ✅ | ✅ | ✅ | ✅ |
| View Own Devices | ✅ | ✅ | ✅ | ✅ |
| Profile Management | ✅ | ✅ | ✅ | ✅ |

---

## Design Features

### Landing Page
- ✅ Animated letter-by-letter title entrance
- ✅ Interactive hover effects on each letter
- ✅ Floating background animations
- ✅ Gradient button with sliding animation
- ✅ Glass-morphism effects
- ✅ Responsive grid layouts

### Login Page
- ✅ Split-screen professional design
- ✅ Large static WiFi logo (40x40 size)
- ✅ Glassmorphism login card
- ✅ Icon-enhanced input fields
- ✅ Gradient submit button
- ✅ Animated background blobs

### Register Page
- ✅ Feature highlights panel
- ✅ Multi-step form with validation
- ✅ Purple/Blue gradient theme
- ✅ Animated entrance effects
- ✅ Scrollable form for smaller screens

### Dashboard
- ✅ Role-based dashboards (Admin, End User, Network Manager, Security Officer)
- ✅ Real-time data updates
- ✅ Interactive charts and graphs
- ✅ Card-based layouts
- ✅ Responsive navigation

### Network Monitoring
- ✅ Live statistics cards
- ✅ Network status with color-coded badges
- ✅ Access point health monitoring
- ✅ Automatic alert generation
- ✅ Real-time refresh (5-10 seconds)

## Current Implementation Status

### ✅ Completed Features
1. **Authentication System**
   - Professional login page with animations
   - Registration page with feature highlights
   - JWT-based authentication
   - Role-based access control

2. **Network Management**
   - Create, update, delete networks
   - Support for WPA3, WPA2, WPA, WEP, Open, Enterprise
   - Channel configuration
   - Max devices and session timeout settings

3. **Access Point Management**
   - Add/edit/delete access points
   - Location tracking (Building, Floor, Room)
   - Status monitoring (Online/Offline)
   - Signal strength tracking
   - Network assignment

4. **Device Management**
   - Device registration
   - Approval workflow
   - Device type categorization
   - MAC address tracking
   - Status management

5. **Network Monitoring Dashboard**
   - Real-time statistics
   - Network status overview
   - Access point health monitoring
   - Automatic alert generation
   - Capacity warnings
   - Offline AP detection

6. **Security Features**
   - Security policy management
   - Device approval system
   - Network security type enforcement

7. **Analytics**
   - Usage statistics
   - Performance metrics
   - Network analytics

8. **User Interface**
   - Modern, animated landing page
   - Professional login/register pages
   - Responsive design
   - Dark mode support
   - Glassmorphism effects
   - Smooth animations

## Future Enhancements (Optional)

- 📍 Heat maps showing WiFi coverage
- 📊 Bandwidth usage per device
- ⏰ Time-based network access
- 🔔 Email alerts for security incidents
- 📱 Mobile app for on-the-go management
- 🗺️ Interactive building floor plans
- 📈 Advanced analytics with predictive insights
- 🔐 Two-factor authentication
- 📋 Audit logs and compliance reports
- 🌐 Multi-language support

---

**Your WiFi Network Management System is ready to use!**  
All features are already implemented and working. Just follow this guide to make the most of your system.
