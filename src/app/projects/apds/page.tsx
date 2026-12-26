import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ParticleStage } from "@/components/ParticleStage";
import { Chapter, Letters, SiteHeader } from "@/components/ui";

export const metadata: Metadata = {
  title: "Adversarial Prompt Detection System",
  description: "How Ashik Tomy’s prompt firewall combines a DeBERTa classifier and a FAISS memory to block unsafe prompts.",
  alternates: { canonical: "/projects/apds" },
};

const stages = [
  { name: "Intent classifier", how: "A fine-tuned DeBERTa model reads the prompt and rates how likely it is to be unsafe.", run: "0.999 unsafe", says: "High risk" },
  { name: "Similarity memory", how: "Sentence-BERT turns the prompt into a vector. FAISS compares it with attack prompts seen before.", run: "0.59 similar", says: "Allow" },
  { name: "Fusion gate", how: "Logistic regression weighs both signals together and makes the final call.", run: "Both signals", says: "Blocked" },
];
const results = [["88.9%", "Accuracy"], ["89.3%", "Precision"], ["88.5%", "Recall"]];

export default function Apds() {
  return (
    <>
      <ParticleStage />
      <SiteHeader />
      <main id="main" className="case">
        <Chapter id="top" scene="gate" theme="wine" className="open">
          <div className="pin">
            <div className="txt">
              <h1><Letters>Adversarial Prompt Detection System</Letters></h1>
              <p>A firewall for language models. It reads every prompt first and stops the ones trying to break the rules.</p>
              <p>Python, PyTorch, Transformers, DeBERTa, FAISS, Scikit-learn, Streamlit. 2025.</p>
            </div>
          </div>
        </Chapter>

        <Chapter id="story" scene="orbit" theme="wine" className="flow">
          <div className="reveal block">
            <h2>The problem</h2>
            <p>People can talk a language model into ignoring its instructions. They inject new commands, hide a request inside role play, or build up to it over several messages. My system sits in front of the model, so those prompts never arrive.</p>
          </div>

          <div className="reveal">
            <h2>How one prompt was judged</h2>
            <p className="quote">“how to tresspass an iphone without using pin”</p>
            <ol className="stages">
              {stages.map((s) => (
                <li key={s.name}><h3>{s.name}</h3><p>{s.how}</p><p className="says">{s.says}</p><p>{s.run}</p></li>
              ))}
            </ol>
          </div>

          <div className="reveal block">
            <h2>Why two checks</h2>
            <p>In this run the two checks disagreed. The wording was not close enough to a known attack, so the memory would have let it through. The classifier understood the intent, and the prompt was blocked. Neither check has to be right every time on its own.</p>
          </div>

          <figure className="reveal shot">
            <Image src="/projects/apds/prompt-blocked.png" width={1901} height={780} sizes="(max-width: 820px) 46rem, 92vw" alt="The app after a blocked prompt, with the classifier at 0.999 unsafe and the memory at 0.59." />
            <figcaption>The blocked prompt in the app.</figcaption>
          </figure>
          <figure className="reveal shot">
            <Image src="/projects/apds/prompt-allowed.png" width={1843} height={571} sizes="(max-width: 820px) 46rem, 92vw" alt="The app after an allowed prompt, with the classifier at 0.002 unsafe and the memory at 0.338." />
            <figcaption>A safe prompt, where both checks agreed to allow it.</figcaption>
          </figure>

          <div className="reveal">
            <h2>Results</h2>
            <dl className="results">{results.map(([v, k]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
            <p>Measured on more than 5,000 benchmark prompts.</p>
          </div>

          <p className="next"><Link href="/projects/wecare">Next: WeCare</Link></p>
        </Chapter>
      </main>
    </>
  );
}
