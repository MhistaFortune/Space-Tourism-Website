# Frontend Mentor - Space Tourism Website Solution

This is a solution to the [Space tourism website challenge on Frontend Mentor](https://www.frontendmentor.io/challenges/space-tourism-multipage-website-g6V6G1WNz). Frontend Mentor challenges help you improve your coding skills by building realistic projects. 

## Table of contents

- [Overview](#overview)
  - [The challenge](#the-challenge)
  - [Screenshot](#screenshot)
  - [Links](#links)
- [My process](#my-process)
  - [Built with](#built-with)
  - [What I learned](#what-i-learned)
  - [Continued development](#continued-development)
  - [Useful resources](#useful-resources)
- [Author](#author)
- [Acknowledgments](#acknowledgments)

## Overview

This project is a high-fidelity recreation of a multi-page Space Tourism website. It serves as a comprehensive demonstration of modern frontend development practices, focusing on responsive design, dynamic data handling, and seamless user navigation.

The application allows users to explore different aspects of a fictional space travel agency:
- **Home**: An inviting entry point with a call to action.
- **Destination**: Detailed information about various planetary destinations (Moon, Mars, Europa, Titan), featuring a tabbed interface.
- **Crew**: Profiles of the mission personnel, organized in a sleek slider format.
- **Technology**: Technical specifications of the spacecraft and equipment, with responsive image handling.

### The challenge

Users should be able to:

- View the optimal layout for each of the website's pages depending on their device's screen size
- See hover states for all interactive elements on the page
- View each page and be able to toggle between the tabs to see new information

### Screenshot

![Desktop View Design](./screenshots/desktop-view.jpeg)
![Mobile View Design](./screenshots/mobile-view.jpeg)
![Tablet View Design](./screenshots/tablet-view.jpeg)

### Links

- Solution URL: [Add your solution URL here]
- Live Site URL: [Add your live site URL here]

## My process

### Built with

- Semantic HTML5 markup
- CSS custom properties
- Flexbox
- CSS Grid
- Mobile-first workflow
- [React](https://reactjs.org/) - JS library
- [Vite](https://vitejs.dev/) - Frontend Tooling
- [TypeScript](https://www.typescriptlang.org/) - Typed JavaScript
- [React Router](https://reactrouter.com/) - For client-side routing

### What I learned

Converting this project from static HTML files to a dynamic React application was a great exercise in state management and component architecture. 

Key technical highlight: Implementing a centralized design system using CSS variables to handle the complex spacing and typography requirements.

```css
:root {
  --clr-dark: 230 35% 7%;
  --clr-light: 231 77% 90%;
  --clr-white: 0 0% 100%;
}
```

Dynamic data rendering from `data.json`:

```tsx
export const Destination = () => {
  const [selectedDestination, setSelectedDestination] = useState(data.destinations[0]);
  // ... mapping logic
}
```

### Continued development

In the future, I plan to:
- Add Framer Motion for smoother page transitions.
- Implement more robust error handling for data fetching.
- Further optimize image loading using specialized components.

### Useful resources

- [Kevin Powell's Scrimba Course](https://scrimba.com/learn/spacetravel) - This was instrumental in understanding the CSS architecture for this project.
- [React Router Documentation](https://reactrouter.com/) - Essential for implementing the multi-page feel.

## Author

- Website - [Your Name]
- Frontend Mentor - [@yourusername](https://www.frontendmentor.io/profile/yourusername)

## Acknowledgments

Thanks to Frontend Mentor for the amazing design assets and clear challenge requirements!
