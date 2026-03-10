import React from 'react'

function Contact() {
  return (
    <div>

      <style>{`
        body{
          background-color: rgb(158, 231, 12);
        }

        .main-content{
          width:400px;
          margin:80px auto;
          padding:30px;
          background:rgb(158, 231, 12);
          border-radius:10px;
          box-shadow:0 4px 10px rgba(0,0,0,0.3);
          text-align:center;
          font-family: Arial, sans-serif;
        }

        .main-content input,
        .main-content textarea{
          width:90%;
          padding:8px;
          border:1px solid black;
          border-radius:5px;
        }

        .main-content button{
          padding:10px 20px;
          background:black;
          color:white;
          border:none;
          border-radius:5px;
          cursor:pointer;
        }

        .main-content button:hover{
          background:#444;
        }
      `}</style>

      <div className="main-content common">
        <h1>Contact Us</h1>
        <p>KLSAC Stores</p>

        <form>
          <label>Name</label><br/>
          <input type="text" placeholder="Enter your name"/><br/><br/>

          <label>Email</label><br/>
          <input type="email" placeholder="Enter your email"/><br/><br/>

          <label>Message</label><br/>
          <textarea placeholder="Enter your message"></textarea><br/><br/>

          <button>Send Message</button>
        </form>

        <br/>

        <h3>Store Details</h3>
        <p>Email: support@klsacstores.com</p>
        <p>Phone: +91 9876543210</p>
        <p>Location: Andhra Pradesh, India</p>
      </div>

    </div>
  )
}

export default Contact