export default function Skills() {
  const skills = [
    'Cyber Security Fundamentals',
    'Networking',
    'Linux',
    'Web Security',
    'Recon & Pentesting'
  ];
  return (
    <section className="max-w-4xl mx-auto px-6 py-16">
      <h2 className="text-2xl font-semibold mb-4">Skills</h2>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {skills.map((s, i) => <li key={i}>• {s}</li>)}
      </ul>
    </section>
  );
}