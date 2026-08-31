import React from 'react';
import { NavLink } from 'react-router-dom';
import { bool } from 'prop-types';
import { StyledMenu } from './Menu.styled';

const Menu = ({ open, ...props }) => {
  const isHidden = open ? true : false;
  const tabIndex = isHidden ? 0 : -1;

  return (
    <StyledMenu open={open} aria-hidden={!isHidden} {...props}>
      <NavLink exact to='/' tabIndex={tabIndex} activeClassName='menuLink--active'>
        About Us
      </NavLink>
      <NavLink to='/book' tabIndex={tabIndex} activeClassName='menuLink--active'>
        Book Event
      </NavLink>
      <NavLink to='/team' tabIndex={tabIndex} activeClassName='menuLink--active'>
        Our Team
      </NavLink>
      <NavLink to='/contact' tabIndex={tabIndex} activeClassName='menuLink--active'>
        Let's Chat
      </NavLink>
    </StyledMenu>
  );
};

Menu.propTypes = {
  open: bool.isRequired,
};

export default Menu;
