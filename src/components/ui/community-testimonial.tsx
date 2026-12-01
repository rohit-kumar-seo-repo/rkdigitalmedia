export interface Testimonial { id: string; quote: string; authorName: string; authorTitle: string; initials: string; rating?: number; }
export interface TestimonialRow { id: string; direction?: 'left' | 'right'; testimonials: Testimonial[]; }
export interface TestimonialsData { title: string; subtitle: string; rows: TestimonialRow[]; }

function Review({ item }: { item: Testimonial }) {
  return <figure><blockquote>“{item.quote}”</blockquote><figcaption>{item.authorName} · {item.authorTitle}</figcaption></figure>;
}

export default function TestimonialsSection({ data }: { data: TestimonialsData }) {
  const reviews = data.rows.flatMap(row => row.testimonials);
  return <section className="studio-section studio-work"><div className="studio-wrap">
    <div className="studio-section-head"><div><p className="studio-kicker"><span /> Google reviews</p><h2>In our clients’ words.</h2></div></div>
    <div className="review-grid">{reviews.slice(0, 2).map(item => <Review key={item.id} item={item} />)}</div>
    {reviews.length > 2 && <details><summary>Read {reviews.length - 2} more reviews</summary><div className="review-grid">{reviews.slice(2).map(item => <Review key={item.id} item={item} />)}</div></details>}
  </div></section>;
}
