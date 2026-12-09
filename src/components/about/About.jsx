import './About.css';
import girl from '../../assets/girl.svg';

const About = () => {
    return (
        <section id="about" className="about">
            <div className="about__content">
                <h2 className="about__title">Acerca de mí</h2>
                <p className="about__paragraph">
                    Soy desarrollador Fronted
                </p>
                <p className="about__paragraph">
                    Aprendisaje continuo
                </p>
                <a href="#" className="btn btn__light">Ver mi Github</a>
            </div>

            <figure className="about__figure">
                <img src={girl} className="about__picture" alt="developer" />
            </figure>
        </section>

    )
}

export default About