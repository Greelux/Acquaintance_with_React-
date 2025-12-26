import React from "react";
import myPhoto from "./assets/me.png";


function ProfileHeader({ fullName, city, photoUrl, position }) {
  return (
    <header style={styles.header}>
      <img src={photoUrl} alt={`${fullName} фото`} style={styles.avatar} />
      <div>
        <h1 style={styles.h1}>{fullName}</h1>
        <p style={styles.muted}>{position}</p>
        <p style={styles.muted}>Місто: {city}</p>
      </div>
    </header>
  );
}

function ContactInfo({ phone, email }) {
  return (
    <section style={styles.card}>
      <h2 style={styles.h2}>Контакти</h2>
      <p><b>Телефон:</b> {phone}</p>
      <p><b>Email:</b> {email}</p>
    </section>
  );
}

function SkillsList({ skills }) {
  return (
    <section style={styles.card}>
      <h2 style={styles.h2}>Навички</h2>
      <ul style={styles.ul}>
        {skills.map((s) => (
          <li key={s} style={styles.li}>{s}</li>
        ))}
      </ul>
    </section>
  );
}

function ExperienceList({ experience }) {
  return (
    <section style={styles.card}>
      <h2 style={styles.h2}>Досвід роботи</h2>
      {experience.map((job) => (
        <article key={`${job.company}-${job.period}`} style={styles.job}>
          <div style={styles.jobTop}>
            <b>{job.role}</b>
            <span style={styles.period}>{job.period}</span>

          </div>
          <div style={styles.muted}>{job.company}</div>
          <ul style={styles.ul}>
            {job.tasks.map((t, i) => (
              <li key={`${job.company}-${i}`} style={styles.li}>{t}</li>
            ))}
          </ul>
        </article>
      ))}
    </section>
  );
}

function PersonalPage({
  fullName,
  phone,
  email,
  city,
  position,
  photoUrl,
  skills,
  experience,
}) {
  return (
    <main style={styles.container}>
      <ProfileHeader
        fullName={fullName}
        city={city}
        position={position}
        photoUrl={photoUrl}
      />

      <div style={styles.grid}>
        <div style={styles.col}>
          <ContactInfo phone={phone} email={email} />
          <SkillsList skills={skills} />
        </div>

        <div style={styles.col}>
          <ExperienceList experience={experience} />
        </div>
      </div>

      <footer style={styles.footer}>
        <span style={styles.muted}>© {new Date().getFullYear()} {fullName}</span>
      </footer>
    </main>
  );
}

export default function App() {
  const profileData = {
    fullName: "Кушнір Кирило Євгенійович",
    phone: "+380 XX XXX XX XX",
    email: "@email.com",
    city: "Dnipro",
    position: "Front-End Developer, AI/ML Engineer",
    photoUrl: myPhoto,
    skills: ["HTML", "CSS", "JavaScript", "React", "Git", "Python", "SQL"],
    experience: [
      {
        role: "Business analyst (Senior)",
        company: "TemaBit Fozzy Group",
        period: "01.2025 – 06.2025",
        tasks: ["Аналізувати існуючий функціонал та бізнес процеси компанії.", "Погоджувати описані вимоги з замовником.", "Підтримувати документацію в Jira та Confluence."],
      },
      {
        role: ".NET Developer",
        company: "PC-Service",
        period: "2025 – теперішній час",
        tasks: ["Розробка та підтримка програмного забезпечення на платформі .NET", "Документування розроблених компонентів та систем", "Первинне тестування, відладка і оптимізація вихідного коду"],
      },
    ],
  };

  return <PersonalPage {...profileData} />;
}

const styles = {
  container: { maxWidth: 980, margin: "0 auto", padding: 20, fontFamily: "Arial, sans-serif" },
  header: { display: "flex", gap: 16, alignItems: "center", padding: 16, border: "1px solid #881111ff", borderRadius: 12, marginBottom: 16 },
  avatar: { width: 120, height: 120, borderRadius: "50%", objectFit: "cover", border: "1px solid #ddd" },
  grid: { display: "grid", gridTemplateColumns: "1fr 1.3fr", gap: 16 },
  col: { display: "flex", flexDirection: "column", gap: 16 },
  card: { padding: 16, border: "1px solid #881111ff", borderRadius: 12 },
  h1: { margin: 0, fontSize: 28 },
  h2: { margin: "0 0 10px 0", fontSize: 20 },
  muted: { color: "#666", margin: "6px 0" },
  ul: { margin: "8px 0 0 18px" },
  li: { margin: "4px 0" },
  job: { paddingTop: 10, borderTop: "1px solid #eee", marginTop: 10 },
  jobTop: { display: "flex", justifyContent: "space-between", gap: 10 },
  footer: { marginTop: 20, paddingTop: 12, borderTop: "1px solid #eee" },
  period: {color: "#666",minWidth: 140,textAlign: "right",},
};
