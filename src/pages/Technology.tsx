import { useState, useEffect } from 'react';
import data from '../../starter-code/data.json';
import './Technology.css';

export const Technology = () => {
    const [selectedTech, setSelectedTech] = useState(data.technology[0]);
    const [isPortrait, setIsPortrait] = useState(window.innerWidth >= 1024);

    useEffect(() => {
        const handleResize = () => {
            setIsPortrait(window.innerWidth >= 1024);
        };

        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    return (
        <main id="main" className="grid-container grid-container--technology flow">
            <h1 className="numbered-title"><span aria-hidden="true">03</span> Space launch 101</h1>

            <div className="number-indicators flex" role="tablist" aria-label="technology list">
                {data.technology.map((tech, index) => (
                    <button
                        key={tech.name}
                        aria-selected={selectedTech.name === tech.name}
                        role="tab"
                        className="ff-serif fs-600"
                        onClick={() => setSelectedTech(tech)}
                    >{index + 1}</button>
                ))}
            </div>

            <article className="technology-info flow" role="tabpanel">
                <header className="flow flow--space-small">
                    <h2 className="fs-200 ff-sans-cond uppercase text-accent letter-spacing-3">The terminology...</h2>
                    <p className="fs-700 uppercase ff-serif">{selectedTech.name}</p>
                </header>
                <p>{selectedTech.description}</p>
            </article>

            <picture>
                <img
                    src={isPortrait ? selectedTech.images.portrait.replace('./', '/') : selectedTech.images.landscape.replace('./', '/')}
                    alt={selectedTech.name}
                />
            </picture>
        </main>
    );
};
