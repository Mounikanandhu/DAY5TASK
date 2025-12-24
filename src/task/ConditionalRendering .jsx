function Greeting() {
  const isLoggedIn = true;

  return <div>{isLoggedIn && <h2>Hello, User!</h2>}</div>;
}

export default Greeting;
