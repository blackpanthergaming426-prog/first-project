export function Parent({ count, total }) {
  return (
    <nav className="navbar navbar-light bg-light">
      <div className="container-fluid">
        <a className="navbar-brand">Student Card</a>

        <span>Students Available: {count}</span>
        <span>Total Likes: {total}</span>
      </div>
    </nav>
  );
}