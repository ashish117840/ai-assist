import { BookOpen, Braces, Code2, Lightbulb, Sparkles } from 'lucide-react';

const suggestions = [
  { icon: Braces, title: 'Explain JavaScript closures', text: 'with a simple example' },
  { icon: Code2, title: 'Create a React project', text: 'from setup to first component' },
  { icon: Lightbulb, title: 'Explain machine learning', text: 'like I’m new to the topic' },
  { icon: BookOpen, title: 'Help me prepare', text: 'for a technical interview' },
];

export function WelcomeScreen({ onPrompt }) {
  return (
    <section className="welcome-screen">
      <div className="welcome-orb"><Sparkles size={25} /></div>
      <p className="eyebrow">A little curiosity goes a long way</p>
      <h1>What can I help you with?</h1>
      <p className="welcome-subtitle">Your intelligent AI assistant for learning, coding and everyday questions.</p>
      <div className="suggestion-grid">
        {suggestions.map(({ icon: Icon, title, text }) => (
          <button className="suggestion-card" key={title} onClick={() => onPrompt(`${title} ${text}`)}>
            <span className="suggestion-icon"><Icon size={18} /></span><span className="suggestion-copy"><strong>{title}</strong><small>{text}</small></span>
          </button>
        ))}
      </div>
    </section>
  );
}
