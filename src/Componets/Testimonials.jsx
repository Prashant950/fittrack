const Testimonials = () => {
  return (
    <section className="testimonials" id="testimonials">
      <div className="section-heading">
        <p className="eyebrow">Reviews</p>
        <h2 className="testimonial-title">What Our Customers Say</h2>
      </div>
      <div className="testimonial-grid">
        <div className="review">
          <p className="review-text">"This smartwatch has completely changed the way I track my fitness. Highly recommend!"</p>
          <p className="review-author">John Doe</p>
        </div>
        <div className="review">
          <p className="review-text">"I love the heart rate monitoring feature. It is accurate and easy to use."</p>
          <p className="review-author">Jane Smith</p>
        </div>
        <div className="review">
          <p className="review-text">"The battery life is amazing. I can go days without charging."</p>
          <p className="review-author">Mike Johnson</p>
        </div>
      </div>
    </section>
  )
}

export default Testimonials
