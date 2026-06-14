// src/FeatureToggle.jsx

function FeatureToggle({ isEnabled, featureName }) {
  if (isEnabled) {
    return <div>{featureName}</div>;
  }

  return <div>Feature "{featureName}" is disabled</div>;
}

export default FeatureToggle;
