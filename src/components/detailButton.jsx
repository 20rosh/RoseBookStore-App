import { Link } from "react-router-dom";
import './moduleCss/module.detailButton.css'

function DetailButton({ bookDetails }) {
  return (
    <Link className="detail-button" to={`/books/${bookDetails.id}`}>
      View Details
    </Link>
  );
}

export default DetailButton;