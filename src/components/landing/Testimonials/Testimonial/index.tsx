// static
import IconQuoteMark from 'assets/images/icon_quote_mark.svg?react';

type TestimonialProps = {
  text: string;
  author: string;
  datetime: string;
};

const Testimonial: React.FC<TestimonialProps> = ({ text, author, datetime }) => (
  <figure className="testimonials-item">
    <IconQuoteMark className="testimonials-item-quotemark" />
    <div className="testimonials-item-content">
      <blockquote className="testimonials-item-quote">
        <p className="testimonials-item-quote-text">
          {text}
        </p>
      </blockquote>
      <figcaption className="testimonials-item-footer">
        <span className="testimonials-item-footer-author">{author}</span>
        <time className="testimonials-item-footer-datetime" dateTime={datetime}>{datetime}</time>
      </figcaption>
    </div>
  </figure>
);

export default Testimonial;
