import "../public/index.css";
function Pizza(props) {
  //   if (props.data.soldOut) {
  //     return (
  //       <div>
  //         <p>Sold out</p>
  //       </div>
  //     );
  //   }
  return (
    <div className={props.data.soldOut ? "pizza sold-out" : "pizza "}>
      <img src={props.data.photoName} />
      <div>
        <h2>{props.data.name}</h2>
        <p>{props.data.ingredients}</p>
        <p>{props.data.soldOut ? "Sold out" : `Price:${props.data.price}`}</p>
      </div>
    </div>
  );
}

export default Pizza;
