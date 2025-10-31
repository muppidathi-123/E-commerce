import React, { useState } from "react";

function Contact() {
    return (
        <section id="contact">
            <h2>Contact</h2>
            <form >
                <label htmlFor="name">Name</label>
                <input type="text" id="name" name="name" /><br /><br />
                <label htmlFor="email">Email</label>
                <input type="email" id="email" name="email" /><br /><br />
                <label htmlFor="message">Message</label>
                <input type="text" id="message" name="message" /><br /><br />
                <button type="submit">Submit</button>
            </form>
        </section>
    );
}

export default Contact;