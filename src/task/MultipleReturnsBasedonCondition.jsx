function TimeGreeting() {
  const time = new Date().getHours();

  if (time < 12) {
    return <h2>Morning</h2>;
  } else if (time < 18) {
    return <h2>Afternoon</h2>;
  } else {
    return <h2>Evening</h2>;
  }
}

export default TimeGreeting;
