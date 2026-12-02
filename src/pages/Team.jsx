import { useNavigate } from 'react-router-dom'
import PageHero from '../components/PageHero'
import { roles } from '../data/content'

export default function Team() {
  const navigate = useNavigate()

  return (
    <div className="route-page">
      <style>{`
        .dermat-team-grid {
          display: grid;
          grid-template-columns: repeat(3, minmax(0, 1fr));
          gap: 24px;
          margin-top: 8px;
        }

        @media (max-width: 1024px) {
          .dermat-team-grid {
            grid-template-columns: repeat(2, minmax(0, 1fr));
          }
        }

        @media (max-width: 640px) {
          .dermat-team-grid {
            grid-template-columns: 1fr;
          }
        }

        .dermat-role-card {
          background: rgba(255, 255, 255, 0.72);
          backdrop-filter: blur(8px);
          -webkit-backdrop-filter: blur(8px);
          border: 1px solid rgba(28, 138, 128, 0.16);
          border-radius: 22px;
          padding: 28px 20px 26px;
          display: flex;
          flex-direction: column;
          align-items: center;
          text-align: center;
          box-shadow: 0 8px 24px rgba(17, 94, 89, 0.05);
          transition: transform 0.22s ease, box-shadow 0.22s ease, background 0.22s ease;
        }

        .dermat-role-card:hover {
          transform: translateY(-4px);
          background: rgba(255, 255, 255, 0.92);
          box-shadow: 0 14px 32px rgba(17, 94, 89, 0.11);
        }

        .dermat-role-header {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 8px;
          margin-bottom: 20px;
        }

        .dermat-role-title {
          font-family: 'Playfair Display', Georgia, serif;
          font-size: 1.32rem;
          font-weight: 700;
          color: #133c38;
          margin: 0;
          line-height: 1.25;
        }

        .dermat-seat-badge {
          display: inline-block;
          font-size: 0.72rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #18796f;
          background: rgba(43, 158, 147, 0.12);
          border: 1px solid rgba(43, 158, 147, 0.25);
          padding: 3px 11px;
          border-radius: 999px;
        }

        .dermat-members-row {
          display: flex;
          justify-content: center;
          align-items: flex-start;
          gap: 22px;
          flex-wrap: wrap;
          width: 100%;
        }

        .dermat-member-item {
          display: flex;
          flex-direction: column;
          align-items: center;
          width: 118px;
        }

        .dermat-member-avatar {
          width: 108px;
          height: 108px;
          border-radius: 50%;
          object-fit: cover;
          object-position: center 20%;
          border: 3px solid #ffffff;
          box-shadow: 0 0 0 2px rgba(43, 158, 147, 0.35), 0 8px 18px rgba(17, 94, 89, 0.12);
          margin-bottom: 10px;
          transition: transform 0.22s ease;
        }

        .dermat-role-card:hover .dermat-member-avatar {
          transform: scale(1.03);
        }

        .dermat-member-name {
          font-size: 0.92rem;
          font-weight: 600;
          color: #1f3a37;
          line-height: 1.3;
        }
      `}</style>

      <PageHero
        accent="meet the"
        title="Our Team"
        subtitle="Meet the leaders driving Derma-T forward"
      />

      <section className="content-section">
        <div className="container">
          <div className="dermat-team-grid">
            {roles.map((r) => (
              <div className="dermat-role-card" key={r.title}>
                <div className="dermat-role-header">
                  <h3 className="dermat-role-title">{r.title}</h3>
                  <span className="dermat-seat-badge">
                    {r.count === 1 ? '1 seat' : `${r.count} seats`}
                  </span>
                </div>

                {r.members && (
                  <div className="dermat-members-row">
                    {r.members.map((member) => (
                      <div className="dermat-member-item" key={member.name}>
                        <img
                          className="dermat-member-avatar"
                          src={member.image}
                          alt={member.name}
                          style={{
                            objectPosition: member.imagePosition || 'center 20%',
                          }}
                        />
                        <span className="dermat-member-name">{member.name}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <section
            className="team-call content-section"
            style={{ marginTop: '48px' }}
          >
            <h2>Join Our Team</h2>
            <p>
              We&apos;re always looking for passionate student leaders to join
              us. Whether you have experience or are eager to learn, there&apos;s
              a role for you in Derma-T.
            </p>
            <button
              className="btn btn-primary btn-large"
              onClick={() => navigate('/contact')}
            >
              Express Interest
            </button>
          </section>
        </div>
      </section>
    </div>
  )
}