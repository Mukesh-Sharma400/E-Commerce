import { Link } from "react-router";

/* A page with nothing on it but a message */
export default function Notice({
  title,
  text,
  link = "/",
  action = "Go to the shop",
}) {
  return (
    <div className="notice">
      <title>{`${title} | Gadget Gully`}</title>
      <h1>{title}</h1>
      <p>{text}</p>
      <Link to={link} className="button">
        {action}
      </Link>
    </div>
  );
}
