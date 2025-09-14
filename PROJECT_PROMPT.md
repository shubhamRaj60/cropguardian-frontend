# Intelligent Pesticide Sprinkling System - Frontend Development Prompt

## Project Overview

Create a modern, responsive web application for an **Intelligent Pesticide Sprinkling System** that determines pesticide application based on plant disease detection using YOLO model integration.

## Technology Stack

- **Frontend**: React.js with JavaScript (no TypeScript)
- **Styling**: Tailwind CSS for modern, responsive design
- **State Management**: React Context API or useState/useEffect
- **HTTP Client**: Axios for API calls
- **UI Components**: Custom components with Tailwind CSS
- **Icons**: React Icons or Heroicons
- **Charts**: Chart.js or Recharts for data visualization

## Core Features to Implement

### 1. Dashboard/Home Page

- **Hero Section**: Eye-catching banner with system overview
- **Real-time Status Cards**:
  - System Status (Online/Offline)
  - Active Cameras
  - Recent Detections
  - Pesticide Tank Level
- **Quick Actions**: Manual spray, emergency stop, system settings
- **Recent Activity Feed**: Latest disease detections and spray actions

### 2. Disease Detection Interface

- **Live Camera Feed**: Real-time video stream from ESP32/Arduino camera
- **Image Upload**: Manual image upload for disease analysis
- **Detection Results**:
  - Disease name and confidence level
  - Affected area percentage
  - Recommended pesticide type
  - Severity level (Low/Medium/High)
- **Detection History**: Timeline of all detections with images

### 3. Pesticide Management

- **Tank Status**: Visual tank level indicator
- **Pesticide Types**: Different pesticides for different diseases
- **Spray Settings**:
  - Automatic spray thresholds
  - Manual spray controls
  - Spray duration and intensity
- **Inventory Management**: Track pesticide usage and remaining stock

### 4. System Configuration

- **Camera Settings**: Resolution, capture frequency
- **Detection Thresholds**: Confidence levels for automatic spraying
- **Spray Parameters**: Duration, intensity, coverage area
- **Alert Settings**: Email/SMS notifications
- **Device Management**: ESP32/Arduino connection status

### 5. Analytics & Reports

- **Detection Statistics**: Daily/weekly/monthly disease detection charts
- **Pesticide Usage**: Consumption trends and cost analysis
- **System Performance**: Uptime, accuracy metrics
- **Export Reports**: PDF/CSV export functionality

### 6. User Management

- **Login/Register**: Authentication system
- **User Roles**: Admin, Operator, Viewer
- **Profile Management**: User settings and preferences

## UI/UX Design Requirements

### Color Scheme

- **Primary**: Green (#10B981) - representing agriculture/nature
- **Secondary**: Blue (#3B82F6) - for technology/trust
- **Accent**: Orange (#F59E0B) - for warnings/alerts
- **Danger**: Red (#EF4444) - for critical alerts
- **Success**: Green (#10B981) - for successful operations

### Layout Structure

- **Header**: Logo, navigation menu, user profile, notifications
- **Sidebar**: Main navigation (Dashboard, Detection, Pesticide, Analytics, Settings)
- **Main Content**: Dynamic content area based on selected page
- **Footer**: System status, version info, quick links

### Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Tablet**: Adapted layout for tablet screens
- **Desktop**: Full-featured desktop experience
- **Breakpoints**: sm (640px), md (768px), lg (1024px), xl (1280px)

## Component Architecture

### Core Components

1. **Layout Components**:

   - Header
   - Sidebar
   - Footer
   - PageContainer

2. **Dashboard Components**:

   - StatusCard
   - ActivityFeed
   - QuickActions
   - SystemOverview

3. **Detection Components**:

   - CameraFeed
   - ImageUpload
   - DetectionResult
   - DetectionHistory

4. **Pesticide Components**:

   - TankIndicator
   - SprayControls
   - PesticideSelector
   - UsageTracker

5. **Common Components**:
   - Button
   - Modal
   - LoadingSpinner
   - Alert
   - Chart
   - Table

## API Integration Points

### Backend Endpoints (Mock for now)

- `GET /api/system/status` - System health check
- `POST /api/detection/analyze` - Send image for disease detection
- `GET /api/detection/history` - Get detection history
- `POST /api/spray/execute` - Trigger pesticide spray
- `GET /api/pesticide/status` - Get tank levels and inventory
- `POST /api/config/update` - Update system configuration
- `GET /api/analytics/dashboard` - Get analytics data

## File Structure

```
src/
├── components/
│   ├── common/
│   ├── dashboard/
│   ├── detection/
│   ├── pesticide/
│   └── layout/
├── pages/
│   ├── Dashboard.js
│   ├── Detection.js
│   ├── Pesticide.js
│   ├── Analytics.js
│   ├── Settings.js
│   └── Login.js
├── context/
│   └── AppContext.js
├── services/
│   └── api.js
├── utils/
│   └── helpers.js
├── assets/
│   ├── images/
│   └── icons/
└── styles/
    └── globals.css
```

## Key Features to Highlight

### 1. Real-time Updates

- WebSocket integration for live camera feed
- Real-time status updates
- Push notifications for critical alerts

### 2. Smart Automation

- Automatic disease detection
- Intelligent pesticide selection
- Threshold-based spraying decisions

### 3. Data Visualization

- Interactive charts for analytics
- Visual disease detection results
- System performance metrics

### 4. Mobile Responsiveness

- Touch-friendly interface
- Optimized for field use
- Offline capability indicators

## Development Guidelines

### Code Quality

- Clean, readable JavaScript code
- Proper component structure
- Error handling and loading states
- Responsive design principles

### Performance

- Lazy loading for images
- Optimized API calls
- Efficient state management
- Fast loading times

### Accessibility

- ARIA labels and roles
- Keyboard navigation
- Screen reader compatibility
- High contrast mode support

## Additional Features to Consider

### 1. Weather Integration

- Weather API integration
- Spray recommendations based on weather
- Rain delay notifications

### 2. IoT Device Management

- Device health monitoring
- Firmware update notifications
- Connection status indicators

### 3. Advanced Analytics

- Machine learning insights
- Predictive maintenance
- Cost optimization suggestions

### 4. Multi-language Support

- English and Hindi language support
- Localized date/time formats
- Regional pesticide names

## Getting Started Instructions

1. **Initialize React App**: Create new React application
2. **Install Dependencies**: Add Tailwind CSS, Axios, React Router, etc.
3. **Setup Project Structure**: Create folder structure as outlined
4. **Implement Core Components**: Start with layout and common components
5. **Build Pages**: Develop each main page with full functionality
6. **Add API Integration**: Connect with backend services
7. **Testing**: Test on different devices and browsers
8. **Deployment**: Prepare for production deployment

## Success Criteria

- Fully responsive design across all devices
- Smooth user experience with loading states
- Real-time data updates and notifications
- Intuitive navigation and user interface
- Professional, modern design aesthetic
- Fast loading and optimal performance
- Comprehensive error handling
- Accessible to users with disabilities

This prompt provides a complete roadmap for building a professional, feature-rich Intelligent Pesticide Sprinkling System frontend that will integrate seamlessly with your YOLO model backend and IoT devices.
