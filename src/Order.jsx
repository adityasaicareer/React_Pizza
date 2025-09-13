import "../public/index.css";
function Order(props) {
  console.log(props.datename);
  return (
    <div className="order">
      <p>Date:{props.daename} and We are open now upto 22:00!</p>
      <button className="orderButton">Order Now</button>
    </div>
  );
}

export default Order;
