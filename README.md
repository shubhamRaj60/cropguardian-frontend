# CropGuardian - Intelligent Pesticide Sprinkling System

A modern, responsive web application for managing an intelligent pesticide sprinkling system that uses AI-powered disease detection to automatically determine when and where to apply pesticides.

## 🌟 Features

### 🏠 Dashboard
- Real-time system status monitoring
- Tank level indicators
- Quick action controls
- Activity feed
- System overview with device status

### 🔍 Disease Detection
- Live camera feed from ESP32/Arduino
- Image upload for manual analysis
- AI-powered disease detection using YOLO model
- Detection history and analytics
- Confidence scoring and severity assessment

### 💧 Pesticide Management
- Tank level monitoring with visual indicators
- Manual and automatic spray controls
- Pesticide inventory management
- Spray history tracking
- Emergency controls

### 📊 Analytics & Reports
- Interactive charts and data visualization
- Detection trends over time
- Pesticide usage analytics
- Disease distribution analysis
- System performance metrics

### ⚙️ System Configuration
- Camera settings (resolution, FPS, quality)
- Network configuration
- Notification preferences
- Detection thresholds
- Auto-spray settings

## 🚀 Technology Stack

- **Frontend**: React.js with JavaScript
- **Styling**: Tailwind CSS
- **Charts**: Chart.js with react-chartjs-2
- **Icons**: React Icons
- **Routing**: React Router DOM
- **State Management**: React Context API
- **Notifications**: React Hot Toast
- **Build Tool**: Vite

## 📦 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd cropguardian-frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/
│   ├── common/           # Reusable components
│   ├── dashboard/        # Dashboard components
│   ├── detection/        # Disease detection components
│   ├── pesticide/        # Pesticide management components
│   ├── analytics/        # Analytics and charts
│   └── layout/          # Layout components (Header, Sidebar)
├── pages/               # Main application pages
├── context/             # React Context for state management
├── services/            # API services
├── utils/               # Utility functions
├── assets/              # Static assets
└── styles/              # Global styles
```

## 🔧 Configuration

### Environment Variables
Create a `.env` file in the root directory:

```env
VITE_API_BASE_URL=http://localhost:8000/api
VITE_WS_URL=ws://localhost:8000/ws
```

### Backend Integration
The frontend is designed to work with a backend API that provides:

- Disease detection endpoints
- Camera stream management
- Pesticide control APIs
- System configuration
- Analytics data

## 🎯 Key Components

### Dashboard
- **StatusCard**: Displays system metrics with visual indicators
- **QuickActions**: Emergency controls and manual operations
- **SystemOverview**: Device status and health monitoring
- **ActivityFeed**: Real-time activity updates

### Disease Detection
- **CameraFeed**: Live stream from ESP32 camera
- **ImageUpload**: Manual image analysis
- **DetectionResult**: AI analysis results with recommendations
- **DetectionHistory**: Historical detection data

### Pesticide Management
- **TankIndicator**: Visual tank level display
- **SprayControls**: Manual and automatic spray controls
- **PesticideInventory**: Stock management
- **SprayHistory**: Usage tracking and analytics

### Analytics
- **DetectionChart**: Disease detection trends
- **UsageChart**: Pesticide consumption analytics
- **DiseaseDistribution**: Disease type breakdown
- **PerformanceMetrics**: System performance indicators

## 🔌 IoT Integration

The system is designed to integrate with:

- **ESP32/Arduino**: Camera and sensor control
- **YOLO Model**: AI disease detection
- **Pump System**: Automated pesticide spraying
- **Sensors**: Tank level, environmental monitoring

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop computers
- Tablets
- Mobile devices
- Field use scenarios

## 🎨 UI/UX Features

- Modern, clean interface
- Intuitive navigation
- Real-time updates
- Interactive charts
- Mobile-first design
- Accessibility support

## 🔒 Security

- User authentication
- Role-based access control
- Secure API communication
- Input validation
- Error handling

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

### Deploy to Static Hosting
The built files in the `dist` directory can be deployed to any static hosting service like:
- Vercel
- Netlify
- GitHub Pages
- AWS S3

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔮 Future Enhancements

- Weather integration
- Predictive analytics
- Mobile app
- Multi-language support
- Advanced reporting
- Machine learning improvements

---

**CropGuardian** - Revolutionizing agriculture with intelligent automation.
