import React from "react";
import "./EventPlanner.css"; // Import CSS file for styling

const EventPlanner = () => {
  return (
    <div className="event-planner-container">
      {/* Header Section */}
      <header>
        <h1>Your Ultimate Event Partner</h1>
        <p>Turning visions into memorable celebrations with precision and style.</p>
      </header>

      {/* Description Section */}
      <section className="description">
        <p>
          From elegant weddings and milestone anniversaries to corporate galas and lively parties, 
          we handle every detail so you can enjoy the moment. Let our team bring your dream event to life with flair and ease.
        </p>
        <button className="get-started-button">Start Planning</button>
      </section>

      {/* Events Categories Section */}
      <section className="events-categories">
        <h2>Our Expertise</h2>
        <div className="categories-grid">
          <div>
            <h3>Weddings & Private Celebrations</h3>
            <ul>
              <li>Luxury Weddings</li>
              <li>Anniversary Soirees</li>
              <li>Engagement Parties</li>
              <li>Baby Showers & Christenings</li>
            </ul>
          </div>

          <div>
            <h3>Corporate & Professional</h3>
            <ul>
              <li>Product Launches</li>
              <li>Team Retreats</li>
              <li>Conferences & Seminars</li>
              <li>Corporate Milestones</li>
            </ul>
          </div>

          <div>
            <h3>Entertainment & Lifestyle</h3>
            <ul>
              <li>Birthday & Graduation Parties</li>
              <li>Music & Cultural Festivals</li>
              <li>Food & Wine Experiences</li>
              <li>Seasonal & Holiday Gatherings</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <ul>
          <li>Tailored event concepts</li>
          <li>Full-service planning support</li>
          <li>Reliable supplier partnerships</li>
          <li>Customizable packages to suit any budget</li>
          <li>Unique themes and décor options</li>
          <li>Seamless execution on the big day</li>
        </ul>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials">
        <h2>Client Experiences</h2>
        <div className="testimonial">
          <p>
            "Our wedding exceeded all expectations. Every detail was flawless, and we felt completely stress-free."
          </p>
          <p>
            <strong>- Emily & Ryan</strong>
          </p>
        </div>
        <div className="testimonial">
          <p>
            "The corporate gala was smooth, elegant, and highly impressive. Attendees are still talking about it!"
          </p>
          <p>
            <strong>- Laura Kim, Event Manager</strong>
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact">
        <h2>Plan Your Next Event With Us</h2>
        <form>
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Your Email" required />
          <textarea
            placeholder="Share your event ideas..."
            required
          ></textarea>
          <button type="submit" className="submit-button">
            Start Planning
          </button>
        </form>
      </section>
    </div>
  );
};

export default EventPlanner;
