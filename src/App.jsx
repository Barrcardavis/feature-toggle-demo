// src/App.jsx
import FeatureToggle from "./FeatureToggle";

function App() {
  return (
    <div style={{ padding: "20px", fontSize: "20px" }}>
      <h1>Feature Toggle Demo</h1>

      <FeatureToggle isEnabled={true} featureName="Dark Mode" />
      <FeatureToggle isEnabled={false} featureName="Beta Dashboard" />
      <FeatureToggle isEnabled={true} featureName="Notifications" />
      <FeatureToggle isEnabled={false} featureName="Experimental AI Assistant" />
    </div>
  );
}

export default App;
