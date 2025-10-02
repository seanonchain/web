import ReactCompareImage from 'react-compare-image'
import HeroAnimation from './components/HeroAnimation'
import './App.css'

function App() {
  return (
    <div className="page">
      <aside className="info">
        <p className="identity">seanwbren.eth</p>
        <div className="compare">
          <ReactCompareImage
            leftImage="/left.png"
            rightImage="/right.png"
            sliderLineColor="#6ef5d5"
            handleSize={36}
          />
        </div>
        <section className="info-section">
          <header className="info-heading">
            <h2 className="section-title section-title--primary">Mempool</h2>
          </header>
          <div className="entry">
            <span className="entry-label">Scion Agents</span>
            <div className="entry-links">
              <a href="https://scion.live" target="_blank" rel="noreferrer">
                scion.live
              </a>
              <a
                className="icon-link"
                href="https://x.com/scion_live"
                target="_blank"
                rel="noreferrer"
                aria-label="Scion on X"
              >
                <span aria-hidden>X</span>
              </a>
            </div>
          </div>
          <div className="entry">
            <span className="entry-label">Facilixir (x402)</span>
            <a
              href="https://github.com/seanonchain/facilixir"
              target="_blank"
              rel="noreferrer"
              className="entry-link"
            >
              GitHub
            </a>
          </div>
        </section>

        <section className="info-section">
          <header className="info-heading">
            <h2 className="section-title">Reputation</h2>
          </header>
          <div className="entry entry-single">
            <a
              href="https://farcaster.xyz/seanwbren"
              target="_blank"
              rel="noreferrer"
              className="entry-label entry-link entry-link--label"
            >
              Farcaster
            </a>
          </div>
          <div className="entry entry-single">
            <a
              href="https://x.com/seanwbren"
              target="_blank"
              rel="noreferrer"
              className="entry-label entry-link entry-link--label"
            >
              X
            </a>
          </div>
          <div className="entry entry-single">
            <a
              href="https://github.com/seanonchain"
              target="_blank"
              rel="noreferrer"
              className="entry-label entry-link entry-link--label"
            >
              GitHub
            </a>
          </div>
          <div className="entry entry-single">
            <a
              href="https://opensea.io/0x0cb27e883e207905ad2a94f9b6ef0c7a99223c37"
              target="_blank"
              rel="noreferrer"
              className="entry-label entry-link entry-link--label"
            >
              Based Art
            </a>
          </div>
          <div className="entry entry-single">
            <a
              href="https://etherscan.io/address/0x0cb27e883e207905ad2a94f9b6ef0c7a99223c37"
              target="_blank"
              rel="noreferrer"
              className="entry-label entry-link entry-link--label"
            >
              Onchain
            </a>
          </div>
        </section>

        <section className="info-section">
          <header className="info-heading">
            <h2 className="section-title">Past Blocks</h2>
          </header>
          <div className="entry entry-single">
            <a
              className="entry-label entry-link entry-link--label"
              href="https://ai.bio.xyz/"
              target="_blank"
              rel="noreferrer"
            >
              Bio Protocol AI Lead '24
            </a>
          </div>
          <div className="entry entry-single">
            <a
              className="entry-label entry-link entry-link--label"
              href="https://x.com/agentprotocol"
              target="_blank"
              rel="noreferrer"
            >
              Agent Protocol Founder '21
            </a>
          </div>
          <div className="entry entry-single">
            <a
              className="entry-label entry-link entry-link--label"
              href="https://www.infura.io/"
              target="_blank"
              rel="noreferrer"
            >
              Infura '19
            </a>
          </div>
          <div className="entry entry-single">
            <a
              className="entry-label entry-link entry-link--label"
              href="https://makerdao.com/en/"
              target="_blank"
              rel="noreferrer"
            >
              MakerDAO '17
            </a>
          </div>
        </section>
      </aside>

      <section className="visual">
        <HeroAnimation />
      </section>
    </div>
  )
}

export default App
