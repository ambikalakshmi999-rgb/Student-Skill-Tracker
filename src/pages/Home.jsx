import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useData } from '../context/DataContext';
import { formatDate } from '../utils/formatters';

export default function Home() {
  const { profile, skills, projects, activityLog, certifications, internships, achievements } = useData();
  const currentProjects = projects.filter((project) => project.status === 'In Progress');
  const latest = activityLog[0];
  const sections = [
    ['Skills', '/skills', skills.length], ['Projects', '/projects', projects.length],
    ['Certificates', '/certifications', certifications.length], ['Internships', '/internships', internships.length],
    ['Achievements', '/achievements', achievements.length],
  ];

  return (
    <div className="notebook">
      <header className="notebook-heading">
        <p>{profile.name || 'Student Skill Tracker'}</p>
        <h1>Learning notebook</h1>
        <Link to="/skills" className="notebook-action">Update a skill <ArrowRight size={16} /></Link>
      </header>
      <div className="notebook-columns">
        <section>
          <h2>Work in progress</h2>
          {currentProjects.length === 0 && <p>Projects marked “In Progress” appear here.</p>}
          {currentProjects.slice(0, 3).map((project) => (
            <article key={project.id}>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <small>{project.technologies?.join(' · ')}</small>
            </article>
          ))}
          <Link to="/projects">All projects <ArrowRight size={15} /></Link>
        </section>
        <section>
          <h2>Notebook index</h2>
          <ul>{sections.map(([label, path, count]) => (
            <li key={path}><Link to={path}>{label}<span>{count}</span></Link></li>
          ))}</ul>
        </section>
      </div>
      <section className="notebook-last">
        <h2>Last entry</h2>
        <p>{latest ? `${latest.action} · ${latest.item} · ${formatDate(latest.date)}` : 'Your first edit will appear here.'}</p>
        <Link to="/dashboard">View activity <ArrowRight size={15} /></Link>
      </section>
    </div>
  );
}
