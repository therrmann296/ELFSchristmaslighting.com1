import { Card, CardContent } from "@/components/ui/card";

interface ReviewsSectionProps {
  className?: string;
}

const ReviewCard = ({ stars, review, author }: { 
  stars: string; 
  review: string; 
  author: string; 
}) => (
  <Card className="bg-white/10 border-white/30 text-secondary-foreground backdrop-blur-sm" itemScope itemType="https://schema.org/Review">
    <CardContent className="p-6">
      <div className="mb-3 text-accent" itemProp="reviewRating" itemScope itemType="https://schema.org/Rating">
        <meta itemProp="ratingValue" content="5" />
        <meta itemProp="bestRating" content="5" />
        {stars}
      </div>
      <blockquote className="italic mb-4 text-sm leading-relaxed" itemProp="reviewBody">"{review}"</blockquote>
      <cite className="font-semibold" itemProp="author" itemScope itemType="https://schema.org/Person">
        <span itemProp="name">{author}</span>
      </cite>
    </CardContent>
  </Card>
);

export default function ReviewsSection({ className = "" }: ReviewsSectionProps) {
  const reviews = [
    {
      stars: "★★★★★",
      review: "Absolutely incredible service! They transformed our home into a winter wonderland. The lights are perfectly placed and the quality is outstanding.",
      author: "Jennifer W. • Bellevue"
    },
    {
      stars: "★★★★★", 
      review: "Professional, punctual, and pristine results. They even came back to adjust one section at no charge. Will definitely book again next year.",
      author: "Michael T. • Kirkland"
    },
    {
      stars: "★★★★★",
      review: "Last year I spent an entire weekend trying to put lights, almost fell off the roof, and still wasn't happy with my lights. This year we used ELF Christmas lighting and we could not be more pleased with the custom design and flawless installation. I went to work like usual and came home to my house completely ready for the holiday. Worth every penny!",
      author: "Jared L. • Bellevue"
    },
    {
      stars: "★★★★★",
      review: "We used E.L.F. this year and wow, what a difference from doing it ourselves. Not cheap but worth it. They handled everything including taking the lights down after New Years which I'm still happy about in March. The neighbors asked who did our house so that's saying something. Will use again.",
      author: "Mark S. • Mercer Island"
    }
  ];

  return (
    <section id="reviews" className={`py-16 md:py-20 bg-secondary text-secondary-foreground ${className}`}>
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {reviews.map((review, index) => (
            <ReviewCard
              key={index}
              stars={review.stars}
              review={review.review}
              author={review.author}
            />
          ))}
        </div>
      </div>
    </section>
  );
}