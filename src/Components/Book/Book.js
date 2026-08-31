import React, { Component } from 'react';
import Form from '../Form/Form';
import Footer from '../../Footer/Footer';
import './Book.css';

export default class Book extends Component {
  render() {
    return (
      <div className='book'>
        <section className='bookInfo'>
          <h1>Let's Brew!</h1>
          <p>Tell us more about your upcoming event and we'll respond with availability and pricing within 24 hours. We can't wait to celebrate with you!</p>
        </section>
        <section className='book__formSection'>
          <Form />
        </section>
        <Footer />
      </div>
    )
  }
}
