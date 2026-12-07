import { useEffect } from 'react';
import ServiceShell from '../services/ServiceShell.jsx';
import { COMPANY } from '../../data/company.js';

/** Shared About-style layout for service and sector detail routes. */
export default function CatalogDocPage({
  shellTitle,
  kicker,
  item,
  peers,
  peerHref,
  peerLinkLabel,
  indexHref,
  indexLabel,
  capabilitiesTitle = 'Capabilities',
  deliverTitle = 'What we deliver',
  relatedTitle,
  relatedItems,
  processTitle = 'How we work',
  mailSubject,
}) {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [item.slug]);

  return (
    <ServiceShell title={shellTitle}>
      <section className="stats service-doc catalog-doc" aria-labelledby="catalog-doc-title">
        <div className="stats-frame">
          <div className="stats-main">
            <div className="pin">
              <div className="ph service-ph">
                <img src={item.image} alt={item.imageAlt} width={880} height={472} decoding="async" />
              </div>
              <p className="over service-over">{kicker}</p>
              <h1 className="big" id="catalog-doc-title">
                {item.titleLines.map((line) => (
                  <span className="ln" key={line}>
                    {line}
                  </span>
                ))}
              </h1>
            </div>

            <div className="col">
              <p className="service-lead">{item.tagline}</p>
              <div className="intro">
                {item.summary.map((para) => (
                  <p key={para.slice(0, 40)}>{para}</p>
                ))}
              </div>

              <div className="commitments-block">
                <p className="commitments-kicker">{capabilitiesTitle}</p>
                <ul className="commitments service-caps">
                  {item.capabilities.map((cap) => (
                    <li key={cap.title}>
                      <strong>{cap.title}.</strong> {cap.text}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="commitments-block">
                <p className="commitments-kicker">{deliverTitle}</p>
                <ul className="commitments service-single-col">
                  {item.includes.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              </div>

              {relatedItems?.length > 0 && (
                <div className="commitments-block">
                  <p className="commitments-kicker">{relatedTitle}</p>
                  <ul className="service-sectors">
                    {relatedItems.map((label) => (
                      <li key={label}>{label}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="btns service-btns">
                <a className="btn fill" href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(mailSubject)}`}>
                  Get a quote
                </a>
                <a className="btn line" href={indexHref}>
                  {indexLabel}
                </a>
              </div>

              <div className="links">
                {peers.map((peer) => (
                  <a key={peer.slug} href={peerHref(peer.slug)}>
                    {peer[peerLinkLabel]}
                  </a>
                ))}
              </div>
            </div>
          </div>

          <div className="stats-nums-wrap service-process-wrap">
            <p className="commitments-kicker">{processTitle}</p>
            <ol className="service-process">
              {item.process.map((step, i) => (
                <li key={step}>
                  <span className="service-process-n">{String(i + 1).padStart(2, '0')}</span>
                  <span className="service-process-t">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>
    </ServiceShell>
  );
}