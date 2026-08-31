import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import emailjs from 'emailjs-com';
import Context from '../../context';
import config from '../../.config';
import Swal from 'sweetalert2';
import Footer from '../../Footer/Footer';
import './Contact.css';

const Required = () => (
  <span className='form__required'>(required)</span>
)

class Contact extends Component {

  static propTypes = {
    history: PropTypes.shape({
      push: PropTypes.func,
    }).isRequired,
  };

  static contextType = Context;

  state = {
    name: {
      touched: false,
      value: '',
    },
    email: {
      touched: false,
      value: '',
    },
    requests: {
      touched: false,
      value: '',
    },
    error: null,
  }

  handleName = (e) => {
    let { name } = this.state
    name.value = e.target.value
    name.touched = true
    this.setState({ name })
  }

  handleEmail = (e) => {
    let { email } = this.state
    email.value = e.target.value
    email.touched = true
    this.setState({ email })
  }

  handleRequests = (e) => {
    let { requests } = this.state
    requests.value = e.target.value
    requests.touched = true
    this.setState({ requests })
  }

  handleFormSubmit = (e) => {
    e.preventDefault()
    const newEmail = {
      name: this.state.name.value,
      email: this.state.email.value,
      requests: this.state.requests.value,
    }

    // Best-effort record to the backend. The endpoint may be unavailable, so
    // it must never block the user-facing success message.
    fetch(`${config.API_ENDPOINT}/api/emails`, {
      method: 'POST',
      body: JSON.stringify(newEmail),
      headers: {
        'content-type': 'application/json',
      },
    }).catch(err => console.error('Email API record failed:', err))

    // Email delivery is the source of truth for the user-facing feedback.
    emailjs.sendForm('gmail', config.CID, e.target, config.UID)
      .then(() => {
        this.context.handleAddEmails(newEmail)
        Swal.fire({
          title: 'Requests Sent!',
          width: 300,
          confirmButtonColor: '#a2c3d3',
        }).then(() => this.props.history.push('/'))
      })
      .catch(error => {
        console.error(error)
        Swal.fire({
          title: 'Oops!',
          text: 'Requests failed to send. Please try again or email us directly.',
          width: 320,
          confirmButtonColor: '#a2c3d3',
        })
        this.setState({ error })
      })
  }

  render() {
    return (
      <div className='contact'>
        <div className='contact__content'>
          <div className='contactFormat'>
            <section className='contactInfo'>
              <h1>Let's Chat</h1>
              <p>Have a question or a special request? Send us a message and we'll get back to you shortly.</p>
            </section>
            <section>
              <form
                className='contact__form'
                onSubmit={this.handleFormSubmit}
                noValidate
              >
                <div className='formInfo'>
                  <label htmlFor='contact-name'>
                    Full Name:
                    {' '}
                    <Required />
                  </label>
                  <input
                    type='text'
                    name='name'
                    id='contact-name'
                    aria-label='Full name'
                    value={this.state.name.value}
                    onChange={this.handleName}
                    required
                  />
                </div>
                <div className='formInfo'>
                  <label htmlFor='contact-email'>
                    Email:
                    {' '}
                    <Required />
                  </label>
                  <input
                    type='email'
                    name='email'
                    id='contact-email'
                    aria-label='Email'
                    value={this.state.email.value}
                    onChange={this.handleEmail}
                    required
                  />
                </div>
                <div className='formInfo'>
                  <label htmlFor='contact-requests'>
                    Additional Requests:
                    {' '}
                    <Required />
                  </label>
                  <textarea
                    name='requests'
                    id='contact-requests'
                    aria-label='Additional requests'
                    value={this.state.requests.value}
                    onChange={this.handleRequests}
                    required
                  />
                </div>
                <div className='form__button'>
                  <button type='submit'>Submit</button>
                </div>
              </form>
            </section>
          </div>
        </div>
        <Footer />
      </div>
    )
  }
}

export default withRouter(Contact);
