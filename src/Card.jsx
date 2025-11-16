export default function Card({b,a}) {
  return <div>
    <img src="https://i.pinimg.com/originals/cc/56/9b/cc569b8a4b8dc3c54ccfaac0b743fba8.jpg"></img>
          <h1>{}</h1>
          <p>{a}</p>
          <div className="price">{b}</div>
          <button>Купить</button>
          </div>;
}