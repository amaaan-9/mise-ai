 "use client";

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { useState } from "react";
import { ArrowUpRight, ChefHat, Clock3, Leaf, Mic, Plus, Sparkles, Utensils } from "lucide-react";

const quickIdeas = ["Something quick", "High protein", "Use up my leftovers"];

export default function Home() {
  const [ingredients, setIngredients] = useState(["Tomatoes", "Eggs", "Spinach"]);
  const [draft, setDraft] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  function addIngredient(value = draft) {
    const clean = value.trim();
    if (clean && !ingredients.some((item) => item.toLowerCase() === clean.toLowerCase())) {
      setIngredients((current) => [...current, clean]);
    }
    setDraft("");
  }

  async function askChef(message = question) {
    if (!message.trim()) return;
    setLoading(true);
    setAnswer("");
    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000"}/api/chef/chat`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message, ingredients, history: [] }),
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.detail || "The chef is unavailable right now.");
      setAnswer(data.reply);
      setQuestion("");
    } catch (error) {
      setAnswer(`Couldn't reach Mise: ${error.message}. Make sure the Python API is running.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="shell">
      <nav className="nav">
        <a className="brand" href="#"><span className="brand-mark"><ChefHat size={20} /></span> mise<span className="brand-dot">.</span></a>
        <div className="nav-links"><a href="#discover">Discover</a><a href="#pantry">My pantry</a><a href="#chef">AI chef</a></div>
        <button className="profile">A</button>
      </nav>

      <section className="hero">
        <div className="hero-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR KITCHEN, REIMAGINED</div>
          <h1>Good food starts<br />with <em>what you have.</em></h1>
          <p>Tell us what’s in your kitchen. We’ll help you turn everyday ingredients into something worth slowing down for.</p>
          <a className="text-link" href="#pantry">Explore your kitchen <ArrowUpRight size={16} /></a>
        </div>
        <div className="hero-image">
          <div className="image-label"><span className="live-dot" /> A little inspiration</div>
          <div className="image-caption"><span>01 / FRESH IDEAS</span><strong>Simple ingredients.<br />Beautifully made.</strong></div>
        </div>
      </section>

      <section className="workspace" id="pantry">
        <div className="section-heading">
          <div><div className="eyebrow">LET&apos;S GET COOKING</div><h2>What’s in your kitchen?</h2><p>Add a few ingredients and let’s find your next favourite.</p></div>
          <span className="step-count">01 <i>—</i> 03</span>
        </div>
        <div className="pantry-card">
          <div className="pantry-top"><div className="mini-icon"><Leaf size={18} /></div><div><strong>Your available ingredients</strong><span>Nothing fancy needed. Start with what you have.</span></div></div>
          <div className="ingredient-list">
            {ingredients.map((item) => <button className="ingredient" key={item} onClick={() => setIngredients((list) => list.filter((x) => x !== item))}>{item}<span>×</span></button>)}
            <form className="add-form" onSubmit={(e) => { e.preventDefault(); addIngredient(); }}><input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Add an ingredient..." /><button aria-label="Add ingredient"><Plus size={17} /></button></form>
          </div>
          <div className="pantry-bottom"><span>Click an ingredient to remove it</span><span>{ingredients.length} ingredients added</span></div>
        </div>
      </section>

      <section className="discover" id="discover">
        <div className="discover-intro"><div className="eyebrow">A LITTLE HELP FROM MISE</div><h2>What are you<br /><em>in the mood for?</em></h2><p>Pick a direction. Your AI chef will take it from there.</p></div>
        <div className="idea-panel">{quickIdeas.map((idea, i) => <button key={idea} className="idea" onClick={() => { setQuestion(`${idea}. Suggest a recipe using my ingredients.`); document.getElementById("chef").scrollIntoView({ behavior: "smooth" }); }}><span>0{i + 1}</span>{idea}<ArrowUpRight size={17} /></button>)}</div>
      </section>

      <section className="chef-section" id="chef">
        <div className="chef-title"><div className="eyebrow"><Sparkles size={13} /> YOUR PERSONAL SOUS-CHEF</div><h2>Ask Mise anything.</h2><p>Recipes, substitutions, cooking questions — think of this as a friend in the kitchen.</p></div>
        <div className="chat-card">
          <div className="chat-head"><div className="chef-avatar"><ChefHat size={19} /></div><div><strong>Mise AI Chef</strong><span><i className="live-dot" /> Ready when you are</span></div><span className="powered">AI POWERED</span></div>
          <div className="chat-welcome"><span className="sparkle"><Sparkles size={18} /></span><div><strong>Let’s make something lovely.</strong><p>Ask me for a recipe with your ingredients, or tell me what you feel like eating.</p></div></div>
          {answer && <div className="answer">
  <strong>Your Mise chef says</strong>
  <div className="markdown-content">
    <ReactMarkdown remarkPlugins={[remarkGfm]}>
      {answer}
    </ReactMarkdown>
  </div>
</div>}
          <form className="chat-input" onSubmit={(e) => { e.preventDefault(); askChef(); }}><input value={question} onChange={(e) => setQuestion(e.target.value)} placeholder="e.g. What can I cook with these ingredients?" /><button disabled={loading}>{loading ? "Thinking..." : <><span>Ask Mise</span><ArrowUpRight size={17} /></>}</button></form>
          <div className="chat-foot"><span><Mic size={14} /> Voice cooking mode coming soon</span><span><Clock3 size={14} /> Practical, step-by-step help</span></div>
        </div>
      </section>

      <footer><a className="brand" href="#"><span className="brand-mark"><Utensils size={17} /></span> mise<span className="brand-dot">.</span></a><span>Made for curious home cooks.</span><span>© 2026 MISE KITCHEN</span></footer>
    </main>
  );
}
