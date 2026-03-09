import { useState } from 'react';
import data from '../../starter-code/data.json';
import './Crew.css';

export const Crew = () => {
    const [selectedCrew, setSelectedCrew] = useState(data.crew[0]);

    return (
        <main id="main" className="grid-container grid-container--crew flow">
            <h1 className="numbered-title"><span aria-hidden="true">02</span> Meet your crew</h1>

            <div className="dot-indicators flex" role="tablist" aria-label="crew member list">
                {data.crew.map((member) => (
                    <button
                        key={member.name}
                        aria-selected={selectedCrew.name === member.name}
                        role="tab"
                        onClick={() => setSelectedCrew(member)}
                    ><span className="sr-only">The {member.role}</span></button>
                ))}
            </div>

            <article className="crew-info flow" role="tabpanel">
                <header className="flow flow--space-small">
                    <h2 className="fs-600 ff-serif uppercase text-white/50">{selectedCrew.role}</h2>
                    <p className="fs-700 uppercase ff-serif">{selectedCrew.name}</p>
                </header>
                <p>{selectedCrew.bio}</p>
            </article>

            <picture>
                <source srcSet={selectedCrew.images.webp.replace('./', '/')} type="image/webp" />
                <img src={selectedCrew.images.png.replace('./', '/')} alt={selectedCrew.name} />
            </picture>
        </main>
    );
};
