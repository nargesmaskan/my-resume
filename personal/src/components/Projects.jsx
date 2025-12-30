import React from 'react';
import { motion } from "framer-motion";
import GitHubIcon from '@mui/icons-material/GitHub';
import Header from './Header';
import shopImage from '../IMAGE/shop.png';
import togImage from '../IMAGE/tog.png';
import '../css/projects.css';

const Projects = () => {
    const projects = [
        {
            image: togImage,
            title: 'Throne of Glass Review',
            description: 'My review of my favorite book with interactive charts',
            url: 'https://github.com/nargesmaskan/first-git-',
            techStack: ['CSS', 'React', 'Ant Design', 'Plotly.js']
        },
        {
            image: shopImage,
            title: 'Clothing Store',
            description: 'Online shop with shopping cart and different categories',
            url: 'https://github.com/nargesmaskan/my-first-shopping-website',
            techStack: ['CSS', 'React']
        }
    ];

    return (
        <>
            <Header />
            <div className="projects-wrapper">
                <div className="projects-bg">
                    <motion.div
                        className="project-h1"
                        initial={{ opacity: 0, y: -50 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 1 }}
                    >
                        <h1>My Projects</h1>
                    </motion.div>
                    <div className="projects-cards">
                        {projects.map((project, index) => (
                            <div className="projects-card" key={index}>
                                <img src={project.image} alt={project.title} style={{ borderRadius: '30px' }} />
                                <h2 className='header-container'>{project.title}</h2>
                                <p>{project.description}</p>
                                <div className="button-container">
                                    {project.techStack.map((tech, idx) => (
                                        <button key={idx}>{tech}</button>
                                    ))}
                                    <button className='codeview' onClick={() => window.open(project.url)}>
                                        View Code <GitHubIcon />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </>
    );
}

export default Projects;
