import React from 'react';
import styled from 'styled-components';

const PredictionsContainer = styled.div`
  border: 1px solid #ddd;
  padding: 16px;
  margin: 16px;
`;

const PredictionItem = styled.div`
  margin-bottom: 12px;
`;

const MeteorologicalPredictions = ({ predictions }) => {
  if (!predictions || predictions.length === 0) {
    return null;
  }

  return (
    <PredictionsContainer>
      <h2>Meteorological Predictions</h2>
      {predictions.map((prediction) => (
        <PredictionItem key={prediction.day}>
          <strong>{prediction.day}</strong>
          <p>High: {prediction.high} °C · Low: {prediction.low} °C</p>
          <p>Forecast: {prediction.description}</p>
        </PredictionItem>
      ))}
    </PredictionsContainer>
  );
};

export default MeteorologicalPredictions;
