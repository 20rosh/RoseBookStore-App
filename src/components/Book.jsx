import DetailButton from "./detailbutton";

function Book(props) {
  return (
    <article className="book-card">
      <div className="book-title-wrap">
        <h2 className="book-title">{props.bookDetails.title}</h2>
      </div>
      <div className="book-cover-wrap">
        <img
          className="book-cover"
          src={props.bookDetails.coverimagesrc}
          alt={`Cover of ${props.bookDetails.title}`}
        />
      </div>
      <p className="book-author">- {props.bookDetails.author}</p>
      <p className="book-description">{props.bookDetails.description}</p>
      <div className="book-meta">
        <p>
          <span>Published:</span> {props.bookDetails.publishedDate}
        </p>
        <p>
          <span>Pages:</span> {props.bookDetails.pages}
        </p>
      </div>
   <DetailButton bookDetails={props.bookDetails} />
    </article>
  );
}

export default Book;
