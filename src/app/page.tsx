import Image from "next/image";
import Workshop from "@/components/Workshop";
import { openProjects, privateProjects, project, years } from "@/lib/projects";

export default function Home() {
  return (
    <>
      <nav aria-label="Main">
        <div className="in">
          <b>Andres Tangarife</b>
          <a className="opt" href="#work">Open work</a>
          <a href="#private">Private</a>
          <a className="opt" href="#path">Background</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>
      <header>
        <div className="in">
          <h1>I build the board, the firmware and the app.</h1>
          <p><span className="role">Electronics technologist and full-stack developer in Edmonton, Alberta. Click anything on the bench to open its project.</span><span className="tap">Tap anything to open its project.</span></p>
        </div>
      </header>
      <main>
        <Workshop />
        <p className="role-below"><span className="in">Electronics technologist and full-stack developer in Edmonton, Alberta.</span></p>
        <section className="band about">
          <div className="in">
            <h2>Hardware by day, everything else after hours</h2>
            <div>
              <p>
                At work I handle oilfield and downhole electronics: PCB inspection and quality control, firmware integration, and
                instrumentation with HART devices, 4–20 mA loops and Modbus RTU. Before that I did field applications and quality
                control for industrial combustion controllers, including building test fixtures.
              </p>
              <p>
                At home I design boards, write bare-metal firmware, and build apps that run on my own server. The same one is
                serving this page.
              </p>
            </div>
          </div>
        </section>

        <section className="band" id="work">
          <div className="in">
            <h2>Open work, code included</h2>
            <div className="open">
              {openProjects.map((p) => (
                <article className="case" id={`p-${p.id}`} key={p.id}>
                  <div>
                    <h3>{p.title}</h3>
                    <div className="tags">
                      {p.live && <span className="tag live">Live</span>}
                      {p.tools.map((t) => <span className="tag" key={t}>{t}</span>)}
                    </div>
                    <p>{p.about}</p>
                    <div className="keys">
                      {p.live && <a className="key" href={p.live}>Open it</a>}
                      {p.code.map((c) => <a className="key dim" href={c.href} key={c.href}>{c.label}</a>)}
                    </div>
                  </div>
                  <div className={p.pixels ? "tube px" : "tube"}>
                    <div><Image src={p.picture.src} width={p.picture.w} height={p.picture.h} alt={p.alt} /></div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band bay" id="private">
          <div className="in">
            <h2>Private work</h2>
            <p className="lead">
              What each one is, how its parts work together and where it stands. The code and the key details stay locked, so some
              pictures are blurred or show my bench in place of the project.
            </p>
            <div className="grid">
              {privateProjects.map((p) => (
                <article id={`p-${p.id}`} key={p.id}>
                  <div className="pic">
                    <Image src={p.picture.src} width={p.picture.w} height={p.picture.h} alt="" />
                    {p.note && <span>{p.note}</span>}
                  </div>
                  <h3>{p.title}</h3>
                  <div className="tags">
                    <span className="tag">{p.kind}</span>
                    <span className={p.live ? "tag live" : "tag"}>{p.status}</span>
                    <span className="tag lock">Private code</span>
                  </div>
                  <p>{p.about}</p>
                  <ol className="flow" aria-label="How the parts connect">
                    {p.flow.map((f) => <li key={f}>{f}</li>)}
                  </ol>
                  <p className="how">{p.how}</p>
                  <dl>
                    <dt>Tools</dt>
                    <dd>{p.tools}</dd>
                    {p.worksWith.length > 0 && (
                      <>
                        <dt>Works with</dt>
                        <dd>
                          {p.worksWith.map((id, i) => (
                            <span key={id}>{i > 0 && ", "}<a href={`#p-${id}`}>{project(id).title}</a></span>
                          ))}
                        </dd>
                      </>
                    )}
                  </dl>
                  {p.live && <div className="go"><a href={p.live}>Open the site</a></div>}
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="band old" id="path">
          <div className="in">
            <div>
              <h2>How I got here</h2>
              <p>Computer Engineering Technology at NAIT, after a start in petroleum engineering.</p>
            </div>
            <ul className="years">
              {years.map(([year, what]) => <li key={year}><b>{year}</b><span>{what}</span></li>)}
            </ul>
          </div>
        </section>
      </main>
      <footer className="band" id="contact">
        <div className="in">
          <div>
            <h2>Need a soldering iron and a Dockerfile?</h2>
            <p>I&apos;m open to jobs and collaborations, especially where hardware and software meet.</p>
          </div>
          <div className="keys">
            <a className="key" href="mailto:andresfelta95@gmail.com">andresfelta95@gmail.com</a>
            <a className="key dim" href="https://github.com/andresfelta95">GitHub</a>
            <a className="key dim" href="https://www.linkedin.com/in/andres-tangarife-267737126/">LinkedIn</a>
          </div>
          <p className="legal">© 2027 Andres Tangarife</p>
        </div>
      </footer>
    </>
  );
}
