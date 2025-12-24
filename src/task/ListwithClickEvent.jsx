function ClickList() {
  const items = ["Apple", "Banana", "Orange"];

  const handleClick = (item) => {
    alert(item);
  };

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index} onClick={() => handleClick(item)}>
          {item}
        </li>
      ))}
    </ul>
  );
}

export default ClickList;
