function ForecastCard(props) {
  return (
    <div className="forecast-card" onClick={props.onClick} >
      <p>{props.day}</p>
      <h3>{props.label} {props.icon}</h3>
      <p>{props.temperature}</p>
    </div>
  );
}


export default ForecastCard; 