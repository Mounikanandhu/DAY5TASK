function ItemList() {
  const items = [];

  if (items.length === 0) {
    return <h3>No items available</h3>;
  }

  return (
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  );
}

export default ItemList;
