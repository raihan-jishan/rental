const NavLink = ({ path, label }) => {
  return (
    <li>
      <a href={path ? path : "/"}>{label}</a>
    </li>
  );
};

export default NavLink;
