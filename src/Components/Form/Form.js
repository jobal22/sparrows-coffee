import React, { Component } from 'react';
import PropTypes from 'prop-types';
import { withRouter } from 'react-router-dom';
import emailjs from 'emailjs-com';
import Context from '../../context';
import config from '../../.config';
import Swal from 'sweetalert2';
import PhoneInput from 'react-phone-input-2';
import './Form.css';

const Required = () => (
  <span className='form__required'>(required)</span>
)

class Form extends Component {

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
    phone: {
      touched: false,
      value: '',
    },
    date: {
      touched: false,
      value: '',
    },
    location: {
      touched: false,
      value: '',
    },
    eventoptions: {
      touched: false,
      value: '',
    },
    eventinfo: {
      touched: false,
      value: '',
    },
    notes: {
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

  handlePhone = (e) => {
    let { phone } = this.state
    // react-phone-input-2 passes the string value directly (not an event)
    phone.value = e
    phone.touched = true
    this.setState({ phone })
  }

  handleEventDate = (e) => {
    let { date } = this.state
    date.value = e.target.value
    date.touched = true
    this.setState({ date })
  }

  handleEventLocation = (e) => {
    let { location } = this.state
    location.value = e.target.value
    location.touched = true
    this.setState({ location })
  }

  handleEventOption = (e) => {
    let { eventoptions } = this.state
    eventoptions.value = e.target.value
    eventoptions.touched = true
    this.setState({ eventoptions })
  }

  handleEventInfo = (e) => {
    let { eventinfo } = this.state
    eventinfo.value = e.target.value
    eventinfo.touched = true
    this.setState({ eventinfo })
  }

  handleNotes = (e) => {
    let { notes } = this.state
    notes.value = e.target.value
    notes.touched = true
    this.setState({ notes })
  }

  handleEventFormSubmit = (e) => {
    e.preventDefault()
    const newEvent = {
      name: this.state.name.value,
      email: this.state.email.value,
      phone: this.state.phone.value,
      date: this.state.date.value,
      location: this.state.location.value,
      eventoptions: this.state.eventoptions.value,
      eventinfo: this.state.eventinfo.value,
      notes: this.state.notes.value,
    }

    // Best-effort record to the backend. The backend endpoint may be
    // unavailable, so it must never block the user-facing success message.
    fetch(`${config.API_ENDPOINT}/api/events`, {
      method: 'POST',
      body: JSON.stringify(newEvent),
      headers: {
        'content-type': 'application/json',
      },
    }).catch(err => console.error('Event API record failed:', err))

    // Email delivery is the source of truth for the user-facing feedback.
    emailjs.sendForm('gmail', config.SID, e.target, config.UID)
      .then(() => {
        this.context.handleAddEvents(newEvent)
        Swal.fire({
          title: 'Booking Information Sent!',
          width: 300,
          confirmButtonColor: '#a2c3d3',
        }).then(() => this.props.history.push('/'))
      })
      .catch(error => {
        console.error(error)
        Swal.fire({
          title: 'Oops!',
          text: 'Booking information failed to send. Please try again or email us directly.',
          width: 320,
          confirmButtonColor: '#a2c3d3',
        })
        this.setState({ error })
      })
  }

  render() {
    return (
      <div className='form'>
        <form
          className='book__form'
          onSubmit={this.handleEventFormSubmit}
          noValidate
        >
          <div className='formInfo'>
            <label htmlFor='name'>
              Full Name:
              {' '}
              <Required />
            </label>
            <input
              type='text'
              name='name'
              id='name'
              aria-label='Full name'
              value={this.state.name.value}
              onChange={this.handleName}
              required
            />
          </div>
          <div className='formInfo'>
            <label htmlFor='email'>
              Email:
              {' '}
              <Required />
            </label>
            <input
              type='email'
              name='email'
              id='email'
              aria-label='Email'
              value={this.state.email.value}
              onChange={this.handleEmail}
              required
            />
          </div>
          <div className='formInfo'>
            <label htmlFor='phone'>
              Phone:
              {' '}
              <Required />
            </label>
            <PhoneInput
              country='us'
              regions={['north-america']}
              value={this.state.phone.value}
              disableCountryCode={true}
              inputProps={{
                name: 'phone',
                id: 'phone',
                required: true,
                placeholder: '(###) ###-####',
                'aria-label': 'Phone number',
              }}
              onChange={this.handlePhone}
            />
          </div>
          <div className='formInfo'>
            <label htmlFor='date'>
              Event Date:
              {' '}
              <Required />
            </label>
            <input
              type='date'
              name='date'
              id='date'
              aria-label='Event date'
              value={this.state.date.value}
              onChange={this.handleEventDate}
              required
            />
          </div>
          <div className='formInfo'>
            <label htmlFor='location'>
              Event Location (Venue):
              {' '}
              <Required />
            </label>
            <input
              type='text'
              name='location'
              id='location'
              aria-label='Event location'
              value={this.state.location.value}
              onChange={this.handleEventLocation}
              required
            />
          </div>
          <div className='formInfo'>
            <label htmlFor='eventoptions'>
              Customize Event:
              {' '}
              <Required />
            </label>
            <select
              name='eventoptions'
              id='eventoptions'
              aria-label='Customize event'
              value={this.state.eventoptions.value}
              onChange={this.handleEventOption}
              required
            >
              <option value=''>--Select--</option>
              <option value='Custom Cups'>Custom Cups</option>
              <option value='Custom Logo for Cart'>Custom Logo for Cart</option>
              <option value='Both Custom Cups and Logo'>Both Custom Cups and Logo</option>
              <option value='No Customizations'>No Customizations</option>
            </select>
          </div>

          <div className='formInfo'>
            <label htmlFor='eventinfo'>
              Please Tell Us About Your Event:
            </label>
            <input
              type='text'
              name='eventinfo'
              id='eventinfo'
              aria-label='Tell us about your event'
              value={this.state.eventinfo.value}
              onChange={this.handleEventInfo}
            />
          </div>
          <div className='formInfo'>
            <label htmlFor='notes'>
              Additional Requests:
            </label>
            <textarea
              name='notes'
              id='notes'
              aria-label='Additional requests'
              value={this.state.notes.value}
              onChange={this.handleNotes}
            />
          </div>
          <div className='form__button'>
            <button type='submit'>Let's Brew!</button>
          </div>
        </form>
      </div>
    )
  }
}

export default withRouter(Form)
