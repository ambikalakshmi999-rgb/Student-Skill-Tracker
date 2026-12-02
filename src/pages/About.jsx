import React from 'react';
import { Link } from 'react-router-dom';

export default function About() {
  return (
    <article className="notebook max-w-3xl">
      <header className="notebook-heading"><h1>Using the tracker</h1></header>
      <section className="notebook-last">
        <h2>After a lab</h2>
        <p>Open Skills, pick the topic you practised, and leave a note about what worked or what you still need to try. Use Projects for work that takes more than one session.</p>
        <Link to="/skills">Open skills →</Link>
      </section>
      <section className="notebook-last">
        <h2>Where your records live</h2>
        <p>Everyone using this browser profile on this site shares the same notebook. Signing in verifies an account. The notebook stays on this device, including after sign-out.</p>
        <p>Export a backup in Settings before clearing browser data. On another device, open Settings and import the JSON file.</p>
        <Link to="/settings">Open backup settings →</Link>
      </section>
    </article>
  );
}
