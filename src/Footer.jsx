import "../public/index.css";
import Order from "./Order";
function Footer() {
  let date = new Date().getHours();
  date = 14;
  const isopen = date >= 12 && date < 22 ? true : false;
  return (
    <div className="footer">
      {isopen && <Order datename={date} />}
      {isopen || <p>We are Closed,we open at 12:00</p>}
    </div>
  );
}

export default Footer;

// the styles were not local they were global and not scoped to particular component
// we can add as many classes as we want for the components
// there are styled components then the styles was belong to single component
