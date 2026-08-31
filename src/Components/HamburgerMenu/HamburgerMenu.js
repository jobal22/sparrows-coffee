import React, { useState, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import FocusLock from 'react-focus-lock';
import { useOnClickOutside } from './hooks';
import HamburgerIcon from '../HamburgerIcon/HamburgerIcon.js';
import Menu from '../Menu/Menu.js';
import './HamburgerMenu.css';

function HamburgerMenu() {
  const [open, setOpen] = useState(false);
  const node = useRef();
  const menuId = 'main-menu';

  useOnClickOutside(node, () => setOpen(false));

  return (
    <div className="NavBar" ref={node}>
      <FocusLock disabled={!open}>
        <HamburgerIcon open={open} setOpen={setOpen} aria-controls={menuId} />
        <Menu open={open} setOpen={setOpen} id={menuId} />
      </FocusLock>
      <nav className='navOp topLeft' aria-label='Main navigation'>
        <NavLink exact className='navButton navAa' to='/' activeClassName='navButton--active'>About Us</NavLink>
        <NavLink className='navButton navAb' to='/book' activeClassName='navButton--active'>Book Event</NavLink>
      </nav>
      <nav className='navOp topRight' aria-label='Main navigation'>
        <NavLink className='navButton navBa' to='/team' activeClassName='navButton--active'>Our Team</NavLink>
        <NavLink className='navButton navBb' to='/contact' activeClassName='navButton--active'>Let's Chat</NavLink>
      </nav>
    </div>
  );
}

export default HamburgerMenu;
