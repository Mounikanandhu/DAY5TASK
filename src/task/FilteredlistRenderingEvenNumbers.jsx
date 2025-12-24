function EvenNumbers() {
  const numbers = [1, 2, 3, 4, 5, 6];

  return (
    <ul>
      {numbers
        .filter((num) => num % 2 === 0)
        .map((num) => (
          <li key={num}>{num}</li>
        ))}
    </ul>
  );
}

export default EvenNumbers;
