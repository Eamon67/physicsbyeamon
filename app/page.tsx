import Link from "next/link";

const topics = [
  { href: "/particles", title: "Particles", blurb: "Photoelectric effect: E = hf − φ" },
  { href: "/waves", title: "Waves", blurb: "Wave speed: c = f λ" },
  { href: "/electricity", title: "Electricity", blurb: "Ohm's law and combining resistors" },
  { href: "/materials", title: "Materials", blurb: "Stress, strain and the Young modulus" },
  { href: "/mechanics", title: "Mechanics", blurb: "Motion under constant acceleration" },
];

export default function Home() {
  return (
    <main style={{ maxWidth: 640 }}>
      <h1>Physics with TypeScript</h1>
      <p>Five AQA AS topics. Each page reads its inputs from controls, calls a pure function from the physics engine, and renders the result.</p>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {topics.map((topic) => (
          <li key={topic.href} style={{ marginBottom: 16 }}>
            <Link href={topic.href} style={{ fontSize: 20, fontWeight: 600 }}>
              {topic.title}
            </Link>
            <div style={{ color: "#666" }}>{topic.blurb}</div>
          </li>
        ))}
      </ul>
    </main>
  );
}
