function Linkkilista(props) {
  return (
    <ul>
      {props.lista.map((item) => (
        <li key={item.id}>
          <a href={item.url} target="_blank" rel="noopener noreferrer">
            {item.nimi}
          </a>
        </li>
      ))}
    </ul>
  );
}

export default Linkkilista;
