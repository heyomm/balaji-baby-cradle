import { ArrowUpRight } from 'lucide-react';
import { profiles } from '../data';
import { Heading } from './Shared';

export default function Links() {
  return (
    <section className="section links-section" id="links">
      <div className="container">
        <Heading eyebrow="FIND US ONLINE" title="More ways to reach us." center>
          Follow our journey, browse the full catalogue and watch our cradles in action.
        </Heading>
        <ul className="profile-grid">
          {profiles.map((profile) => (
            <li key={profile.name}>
              <a className="profile-card" href={profile.href} target="_blank" rel="noopener noreferrer">
                <span className="profile-logo">
                  <img src={`/images/links/${profile.logo}.png`} alt="" width="512" height="512" loading="lazy" />
                </span>
                <span className="profile-text">
                  <span className="profile-name">{profile.name}</span>
                  <span className="profile-meta">{profile.meta}</span>
                </span>
                <ArrowUpRight className="profile-arrow" size={15} aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
