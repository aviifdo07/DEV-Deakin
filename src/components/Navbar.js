// Navbar.js
import React from 'react';
import { Menu } from 'semantic-ui-react';
import { Link, useLocation } from 'react-router-dom';

function Navbar() {
  const location = useLocation();

  return (
    <Menu pointing secondary>
      <Menu.Item
        name="Home"
        active={location.pathname === '/'}
        as={Link}
        to="/"
      />
      <Menu.Item
        name="Articles"
        active={location.pathname === '/articles'}
        as={Link}
        to="/articles"
      />
      <Menu.Item
        name="Tutorials"
        active={location.pathname === '/tutorials'}
        as={Link}
        to="/tutorials"
      />
      <Menu.Item
        name="About"
        active={location.pathname === '/about'}
        as={Link}
        to="/about"
      />
    </Menu>
  );
}

export default Navbar;
