import { NavLink } from "react-router-dom";
import { NavContainer, NavItem } from "./TypeNav.styles";

const NAV_ITEMS = [
  { label: "MCQ", to: "/mcq" },
  { label: "Coding", to: "/coding" },
  { label: "SQL", to: "/sql" },
];

function TypeNav() {
  return (
    <NavContainer>
      {NAV_ITEMS.map((item) => (
        <NavItem key={item.to}>
          <NavLink to={item.to}>{item.label}</NavLink>
        </NavItem>
      ))}
    </NavContainer>
  );
}

export default TypeNav;
