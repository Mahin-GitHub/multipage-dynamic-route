import React from 'react'

const Contact = () => {
  const handleFormSubmit = (formData) => {
    // console.log(formData.entries());
    const formInputData = Object.fromEntries(formData.entries());
    console.log(formInputData);


  }
  return (
    <section >
      <h2 className='container title'>Contact Us</h2>

      <div className='contact-wrapper container'>
        <form action={handleFormSubmit} >

          <input
            type='text'
            required
            autoComplete='false'
            placeholder='Enter your name'
            name='username'

          />
          <input
            type='email'
            required
            autoComplete='form-control'
            placeholder='Enter your email'
            name='email'
          />
          <textarea
            className='form-control'
            rows="10"
            placeholder='Enter your message'
            name="message"
            required
            autoComplete='false'
            id="">

          </textarea>
          <button type='submit'>Send</button>
        </form>

      </div>
    </section>
  )
}

export default Contact