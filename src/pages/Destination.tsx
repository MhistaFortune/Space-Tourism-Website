import { useState } from 'react';
import data from '../../starter-code/data.json';
import './Destination.css';

export const Destination = () => {
    const [selectedDestination, setSelectedDestination] = useState(data.destinations[0]);

    return (
        <main id="main" className="grid-container grid-container--destination flow">
            <h1 className="numbered-title"><span aria-hidden="true">01</span> Pick your destination</h1>

            <picture>
                <source srcSet={selectedDestination.images.webp.replace('./', '/')} type="image/webp" />
                <img src={selectedDestination.images.png.replace('./', '/')} alt={selectedDestination.name} />
            </picture>

            <div className="tab-list underline-indicators flex" role="tablist" aria-label="destination list">
                {data.destinations.map((destination) => (
                    <button
                        key={destination.name}
                        aria-selected={selectedDestination.name === destination.name}
                        role="tab"
                        className="uppercase ff-sans-cond text-accent letter-spacing-2"
                        onClick={() => setSelectedDestination(destination)}
                    >
                        {destination.name}
                    </button>
                ))}
            </div>

            <article className="destination-info flow" role="tabpanel">
                <h2 className="fs-800 uppercase ff-serif">{selectedDestination.name}</h2>
                <p>{selectedDestination.description}</p>

                <div className="destination-meta flex">
                    <div>
                        <h3 className="text-accent fs-200 uppercase">Avg. distance</h3>
                        <p className="ff-serif uppercase">{selectedDestination.distance}</p>
                    </div>
                    <div>
                        <h3 className="text-accent fs-200 uppercase">Est. travel time</h3>
                        <p className="ff-serif uppercase">{selectedDestination.travel}</p>
                    </div>
                </div>
            </article>
        </main>
    );
};
