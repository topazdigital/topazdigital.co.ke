import SEO from "@/components/SEO";
import PageHero from "@/components/PageHero";
import CtaBanner from "@/components/CtaBanner";
import ReviewsSection from "@/components/ReviewsSection";
import { Squiggle } from "@/components/Brand";
import { ReviewsArt } from "@/components/Graphics";
import { Helmet } from "react-helmet-async";

export default function Reviews() {
  return (
    <>
      <SEO
        title="Client Reviews | Topaz Digital Kenya"
        description="Read real reviews from Kenyan businesses and individuals who trusted Topaz Digital with websites, branding, cyber services and digital products. Share your own experience."
        keywords="Topaz Digital reviews, digital agency Kenya reviews, web design testimonials Kenya"
      />
      <Helmet>
        <script type="application/ld+json">
          {JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Organization",
            name: "Topaz Digital",
            url: "https://topazdigital.co.ke",
            aggregateRating: { "@type": "AggregateRating", ratingValue: "4.9", reviewCount: "150", bestRating: "5" },
          })}
        </script>
      </Helmet>

      <PageHero
        align="center"
        eyebrow="Client Reviews"
        title={
          <>
            Trusted by Businesses{" "}
            <span className="relative inline-block whitespace-nowrap text-topaz-500">
              Across Kenya.
              <Squiggle className="absolute -bottom-2 left-0 text-topaz-400" />
            </span>
          </>
        }
        description="We measure success by what our clients say and by the results they get. Read their words below, then tell us about your own experience."
        visual={<ReviewsArt />}
      />

      <ReviewsSection />

      <CtaBanner
        title="Ready to Be Our Next Happy Client?"
        text="Tell us what you need and we will show you exactly how we can help, with a clear price and timeline."
        primaryLabel="Start Your Project"
      />
    </>
  );
}
