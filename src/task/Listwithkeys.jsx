const NameList = () => {
  const names = ["Mounika", "Anu", "Priya"];
  return (
    <ul>
      {names.map((name, index) => (
        <li key={index}>{name}</li>
      ))}
    </ul>
  );
};

export default NameList;

