import aboutImg from "../images/about.jpeg";
import Title from "./Title";

const About = () => {
  return (
    <section className="section" id="about">
      <Title title="about" subTitle="us" />

      <div className="section-center about-center">
        <div className="about-img">
          <img src={aboutImg} className="about-photo" alt="awesome beach" />
        </div>
        <article className="about-info">
          <h3>Explore The Difference</h3>
          <p>
            We believe that life is meant to be experienced, not just observed.
            Our mission is to immerse you in the world's most breathtaking
            contrasts—from the quiet majesty of hidden mountain trails to the
            beating heart of the globe's most vibrant destinations.
          </p>
          <p>
            Whether you are witnessing the sunrise over the timeless marble
            domes of the Taj Mahal, or losing yourself in the neon-lit energy of
            skyscraper-lined harbors where ancient traditions meet modern
            skylines, our expert guides handle every detail. You just need to
            show up and embrace the adventure.
          </p>
          <a href="#about" className="btn">
            Read More
          </a>
        </article>
      </div>
    </section>
  );
};

export default About;
