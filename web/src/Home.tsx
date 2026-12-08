
import { Link } from "react-router-dom";
import { Button, Card, Badge, SearchBar } from "./components/ui";
import { Navbar, Footer } from "./components/navigation";
import "./Home.css";

const subjects = [
  { icon: "✳", name: "Science", description: "Understand the world around you.", color: "science" },
  { icon: "⌘", name: "Technology", description: "Explore what humans can create.", color: "technology" },
  { icon: "∑", name: "Mathematics", description: "Find patterns in everything.", color: "mathematics" },
  { icon: "❋", name: "Humanities", description: "Discover people, ideas and cultures.", color: "humanities" },
];

const discoveries = [
  {
    category: "SCIENCE",
    title: "The curious mathematics of nature",
    description: "From branching trees to spiralling galaxies, mathematics appears in unexpected places.",
    author: "ActiveLearn Editorial",
    read: "6 min read",
    symbol: "❋",
  },
  {
    category: "TECHNOLOGY",
    title: "How computers learn to see",
    description: "A gentle introduction to computer vision and how machines interpret images.",
    author: "ActiveLearn Editorial",
    read: "8 min read",
    symbol: "⌘",
  },
  {
    category: "HUMANITIES",
    title: "Why do languages evolve?",
    description: "Languages are living systems, constantly changing with the people who speak them.",
    author: "ActiveLearn Editorial",
    read: "5 min read",
    symbol: "✳",
  },
];

export default function Home() {
  return (
    <div className="home">
      <Navbar
        brand={
          <>
            <span>ActiveLearn</span>
          </>
        }
        items={[
          { label: "Explore", href: "/explore" },
          { label: "Teach", href: "/teach" },
          { label: "Research", href: "/research" },
          { label: "About", href: "/about" },
        ]}
        action={
          <Button onClick={() => window.location.href = "/login"}>
            Get started
          </Button>
        }
      />

      <main>
        {/* Hero */}
        <section className="home-hero">
          <div className="home-hero-content">
            <Badge>LEARNING WITHOUT LIMITS</Badge>

            <h1>
              There is always
              <br />
              more to <em>wonder.</em>
            </h1>

            <p>
              A place for curious minds to learn, share ideas,
              teach others and discover something extraordinary.
            </p>

            <div className="home-hero-actions">
              <Button onClick={() => window.location.href = "/explore"}>
                Start exploring <span>→</span>
              </Button>
              <Link to="/teach" className="home-text-link">
                Share what you know ↗
              </Link>
            </div>

            <div className="home-hero-note">
              <span className="home-note-dot" />
              Built for the endlessly curious.
            </div>
          </div>

          <div className="home-hero-art" aria-hidden="true">
            <div className="art-orbit orbit-one" />
            <div className="art-orbit orbit-two" />
            <div className="art-circle">
              <span>?</span>
            </div>
            <div className="art-spark spark-one">✳</div>
            <div className="art-spark spark-two">✦</div>
            <div className="art-spark spark-three">·</div>
            <div className="art-caption">STAY CURIOUS</div>
          </div>
        </section>

        {/* Search */}
        <section className="home-search-section">
          <div>
            <span className="eyebrow">YOUR NEXT DISCOVERY</span>
            <h2>What are you curious about?</h2>
          </div>
          <SearchBar placeholder="Search topics, ideas, or questions..." />
        </section>

        {/* Subjects */}
        <section className="home-section">
          <div className="home-section-heading">
            <div>
              <span className="eyebrow">A WORLD OF KNOWLEDGE</span>
              <h2>Explore your interests.</h2>
            </div>
            <Link to="/explore" className="home-text-link">
              All subjects ↗
            </Link>
          </div>

          <div className="subject-grid">
            {subjects.map((subject) => (
              <Link
                to={`/explore?subject=${subject.name.toLowerCase()}`}
                className={`subject-card ${subject.color}`}
                key={subject.name}
              >
                <span className="subject-icon">{subject.icon}</span>
                <div>
                  <h3>{subject.name}</h3>
                  <p>{subject.description}</p>
                </div>
                <span className="subject-arrow">↗</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Discoveries */}
        <section className="home-discoveries">
          <div className="home-section-heading">
            <div>
              <span className="eyebrow">FRESH PERSPECTIVES</span>
              <h2>Ideas worth exploring.</h2>
            </div>
            <Link to="/explore" className="home-text-link">
              Explore more ↗
            </Link>
          </div>

          <div className="discovery-grid">
            {discoveries.map((item) => (
              <Card className="discovery-card" key={item.title}>
                <div className="discovery-art">
                  <span>{item.symbol}</span>
                </div>
                <div className="discovery-content">
                  <span className="eyebrow">{item.category}</span>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <div className="discovery-meta">
                    <span>{item.author}</span>
                    <span>{item.read}</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Community */}
        <section className="home-community">
          <div className="community-decoration">✳</div>
          <span className="eyebrow">KNOWLEDGE GROWS WHEN SHARED</span>
          <h2>
            You have something
            <br />
            <em>worth sharing.</em>
          </h2>
          <p>
            Teach a skill, publish your research, or share an idea.
            Your knowledge could be someone's next big discovery.
          </p>
          <div className="home-hero-actions">
            <Button onClick={() => window.location.href = "/teach"}>
              Become an educator ↗
            </Button>
            <Link to="/research" className="home-text-link">
              Publish research
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
