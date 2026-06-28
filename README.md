# CareNova - AI Powered Preventive Healthcare Platform

Developed for **Biothon 2026 Round 2**
* **Team Name**: ASCEND
* **Team ID**: TM-FHXRSN

---

## 🌟 Project Overview

**CareNova** is a next-generation, premium AI-powered preventive healthcare ecosystem designed to shift the medical paradigm from reactive care (treating illness) to proactive wellness (preventing disease). By consolidating real-time biometric tracking, smart predictive modeling, localized health timeline projections, and intuitive conversational AI assistance, CareNova empowers users to take absolute charge of their health before complications arise.

## ⚠️ The Problem Statement

The modern healthcare landscape is heavily **reactive**. Individuals typically consult medical professionals only *after* symptoms manifest, often leading to delayed diagnoses, higher treatment costs, and poorer health outcomes. 

Moreover, health data is highly fragmented across disparate wearables, medication schedules, and clinical reports. There is a lack of an integrated system that can continuously analyze this telemetry, forecast long-term physiological trends, and deliver personalized, clinical-grade preventive recommendations.

## 🚀 Key Features

*   **Nova AI Assistant (Full-Screen & Floating)**: An advanced conversational agent providing medical-grade health insights, symptoms screening, diet recommendations, and interactive query streaming.
*   **AI Health Prediction**: Advanced simulation models that project weight, BMI, and overall cardiovascular risk trends across 30, 90, 180, and 365 days based on active habits.
*   **Automated Emergency SOS Module**: An automated, multi-step SOS workflow that compiles emergency medical dossiers, obtains real-time location telemetry, locates nearby hospitals, and simulates emergency dispatches.
*   **Interconnected Analytics & Telemetry**: Dynamic charting showing health score progress over time, backed by global Zustand state management.
*   **Medication Plan & Tracker**: Fully interactive schedule manager supporting add, check off, and weekly compliance tracking.
*   **Global Command Palette Search**: Quick modal lookup to access any module, report, doctor, or setting dynamically.
*   **Wearable Integration Center**: Device pairing dashboard (Apple Watch, Oura Ring) with visual indicators for battery, connection state, and last sync.
*   **Health Reports Generator**: One-click professional report generation with real PDF download functionality utilizing `html2canvas` and `jsPDF`.

## 🛠️ Technology Stack

*   **Core**: React 18, TypeScript, Vite
*   **Styling**: Tailwind CSS (Premium glassmorphism, 3D layer aesthetics, customized gradients)
*   **State Management**: Zustand (Persisted via `localStorage`)
*   **Animations**: Framer Motion (Smooth easing, standard 150-250ms transitions, no bounce)
*   **Charts**: Recharts (Modern SVG interactive charts)
*   **PDF Generation**: html2canvas & jsPDF
*   **Icons**: Lucide React
*   **Date Formatting**: date-fns

## 📁 Folder Structure

```
carenova/
├── public/              # Static assets
├── src/
│   ├── components/      # Shared components
│   │   ├── ui/          # Core design system components (Card, Button, Badge)
│   │   ├── AIAssistant.tsx
│   │   ├── GlobalSearch.tsx
│   │   └── NotificationCenter.tsx
│   ├── layouts/         # Layout components (Dashboard & Auth layouts)
│   ├── lib/             # Utility helper files
│   ├── pages/           # Platform pages (Analytics, Emergency, Predictions, etc.)
│   ├── store/           # Zustand global state definition
│   ├── App.tsx          # Router and module routing definition
│   ├── index.css        # Custom premium style guide & variables
│   └── main.tsx         # App entrypoint
├── package.json         # Dependencies & scripts
└── tailwind.config.js   # Tailored theme configurations
```

## ⚙️ Installation & Setup

Ensure you have [Node.js](https://nodejs.org/) installed.

1.  **Clone the Repository**:
    ```bash
    git clone https://github.com/mugi-1624/CareNova.git
    cd CareNova
    ```

2.  **Install Dependencies**:
    ```bash
    npm install
    ```

3.  **Run Development Server**:
    ```bash
    npm run dev
    ```

4.  **Build for Production**:
    ```bash
    npm run build
    ```

## 🔮 Future Scope

1.  **Direct Wearable BLE Sync**: Integrate actual Web Bluetooth APIs to sync live PPG and heart rate telemetry from Garmin and Apple Health.
2.  **On-device ML Diagnostics**: Deploy lightweight TensorFlow.js models directly in the client browser for offline symptom analysis and cardiac risk scoring.
3.  **Telehealth API Integrations**: Direct virtual consultation scheduling linked with localized medical networks and practitioner registries.

## 📄 License

Distributed under the MIT License. See `LICENSE` for more details.
