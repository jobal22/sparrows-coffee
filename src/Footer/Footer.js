import React, { Component } from 'react';
import config from '../.config';
import './Footer.css';

export default class Footer extends Component {
  render() {
    return (
      <footer className="App__footer">
        <ol className='footIcon'>
          <li>
            <a className='fIcon far fa-envelope' href={`mailto:${config.email}`} target='_blank' rel="noopener noreferrer" aria-label='Email Sparrows Coffee'>
              <span className='sr-only'>Email</span>
            </a>
          </li>
          <li>
            <a className='fIcon fab fa-linkedin-in' href='https://www.linkedin.com/' target='_blank' rel="noopener noreferrer" aria-label='Sparrows Coffee on LinkedIn'>
              <span className='sr-only'>LinkedIn</span>
            </a>
          </li>
          <li>
            <a className='fIcon fab fa-instagram' href='https://www.instagram.com/sparrowscoffeega/' target='_blank' rel="noopener noreferrer" aria-label='Sparrows Coffee on Instagram'>
              <span className='sr-only'>Instagram</span>
            </a>
          </li>
        </ol>
        <p>COPYRIGHT © 2020 SPARROWS COFFEE CO. | ALL RIGHTS RESERVED</p>
      </footer>
    )
  }
}
