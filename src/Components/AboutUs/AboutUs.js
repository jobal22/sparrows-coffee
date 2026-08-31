import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import config from '../../.config';
import './AboutUs.css';

export default function AboutUs() {
  const [offsetY, setOffsetY] = useState(0);
  const handleScroll = () => setOffsetY(window.pageYOffset);

  useEffect(() => {
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className='aboutUs'>
      <section className='bookEvent'>
        <div className='bookEvent__background' aria-hidden='true' />
        <div className='bookEvent__content'>
          <h1>Craft Coffee.<br className='bookEvent__break' />Anywhere.</h1>
          <button className='btn btn--light'><Link className='aboutUsLink' to='/book'>Book Event</Link></button>
        </div>
      </section>

      <section className='passion'>
        <div className='passion__inner'>
          <h2>Our Passion</h2>
          <p>Who says no to coffee? A person's ability to smell can evoke particular memories; the scent of a freshly pulled shot of espresso will bring your guests back to that star-lit night they were given the opportunity to sip on a drink they just could not forget. You bring the people, we bring the coffee. Let us make your dreams come true by providing not only the best coffee but enhancing your event that allows you to sit down and enjoy... or get up and get more. At Sparrows, we are committed to offering you the best coffee at your next event!</p>
        </div>
      </section>

      <section className='teamMember'>
        <div className='teamMember__background' aria-hidden='true' style={{ transform: `translateY(${offsetY * 0.05}px)` }} />
        <div className='teamMember__content'>
          <h1>Coffee with Personality</h1>
          <button className='btn btn--light'><Link className='aboutUsLink' to='/team'>Meet Our Team</Link></button>
        </div>
      </section>

      <section className='passion custom'>
        <div className='passion__inner'>
          <h2>Customize Events</h2>
          <p>Customizing the coffee needs for your event is easy! When you go to book your event, fill out the form and leave detailed information about the size of your event and your expectations. We will contact you as soon as possible to figure out a plan and pricing. We know planning and hosting an event is tough. So we want to ease your stress and your coffee cravings.</p>
          <div className='priceCollection'>
            <button className='btn btn--brand'><Link className='aboutUsLink aboutUsLink--light' to='/book'>Book Event</Link></button>
          </div>
        </div>
      </section>

      <footer className='AU__footer'>
        <ol className='footIcon'>
          <li>
            <a className='fIcon far fa-envelope' href={`mailto:${config.email}`} target='_blank' rel='noopener noreferrer' aria-label='Email Sparrows Coffee'>
              <span className='sr-only'>Email</span>
            </a>
          </li>
          <li>
            <a className='fIcon fab fa-linkedin-in' href='https://www.linkedin.com/' target='_blank' rel='noopener noreferrer' aria-label='Sparrows Coffee on LinkedIn'>
              <span className='sr-only'>LinkedIn</span>
            </a>
          </li>
          <li>
            <a className='fIcon fab fa-instagram' href='https://www.instagram.com/sparrowscoffeega/' target='_blank' rel='noopener noreferrer' aria-label='Sparrows Coffee on Instagram'>
              <span className='sr-only'>Instagram</span>
            </a>
          </li>
        </ol>
        <p>COPYRIGHT © 2020 SPARROWS COFFEE CO. | ALL RIGHTS RESERVED</p>
      </footer>
    </div>
  )
}
