function DeliveryStep({ number, text }) {
  return (
    <div className="delivery-step">
      <div className="step-number">{number}</div>
      <div className="step-text">{text}</div>
    </div>
  );
}

export default DeliveryStep;