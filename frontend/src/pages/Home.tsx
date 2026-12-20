import { Link } from "react-router";

export default function Home() {
  return (
    <div className="flex-col">
      <h1>Caravan</h1>
      <h2>A trading site for keyboard enthusiasts</h2>
      <div className="flex-col">
        <Link to={"/login"}>Login</Link>
        <Link to={"/users/:id"}>User detail</Link>
        <Link to={"/listings"}>listings</Link>
        <Link to={"/listing-detail"}>listing-detail</Link>
      </div>
    </div>
  );
}
