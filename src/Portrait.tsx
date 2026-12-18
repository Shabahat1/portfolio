import { profile } from './content'

// Original image coordinates. The silhouette is a presentation mask, not a modified photograph.
const silhouette = `M447 527 L445 515 Q446 504 460 491 L470 476 Q487 461 512 459
 Q529 456 542 460 L557 461 Q570 461 587 489 L592 500 L600 509 L611 520
 Q616 539 605 577 L602 588 Q598 617 580 628 L572 645 L568 666
 Q578 668 588 690 L610 709 Q631 705 637 726 L664 731 L697 750
 Q717 786 714 827 L712 867 L714 896 Q719 905 711 918
 Q694 992 665 1043 Q662 1055 644 1060 L668 1220 L227 1220 L219 1126
 L230 1080 L252 1055 L265 1032 Q235 1028 233 984 Q232 911 258 840
 L263 824 Q282 787 302 737 Q321 697 342 691 L366 684 L371 686 L376 680
 Q410 690 440 684 L451 666 L447 659 L448 647 L445 630 L444 620
 Q435 616 443 589 L432 584 L429 564 Q431 559 442 558 L444 543 Z`

function Halo() {
  return (
    <svg viewBox="0 0 600 600" className="halo" fill="none" stroke="url(#spectrum)">
      <defs>
        <linearGradient id="spectrum" x1="0" x2="1" y1=".3" y2=".6">
          <stop stopColor="var(--cyan)" />
          <stop offset=".4" stopColor="var(--blue)" />
          <stop offset="1" stopColor="var(--violet)" />
        </linearGradient>
        <filter id="blur">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <g opacity=".4">
        <circle cx="300" cy="300" r="287" strokeWidth=".65" strokeDasharray="2 6" />
        <circle cx="300" cy="300" r="269" strokeWidth=".6" />
        <circle cx="300" cy="300" r="240" strokeWidth=".7" />
        <circle cx="300" cy="300" r="204" strokeWidth=".5" strokeDasharray="16 12 90 12" />
        <path d="M0 300h600 M300 0v600" strokeDasharray="4 6" />
      </g>
      <circle
        cx="300"
        cy="300"
        r="257"
        strokeWidth="8"
        opacity=".6"
        strokeDasharray="1.1 6.375"
        className="spin"
      />
      <circle cx="300" cy="300" r="224" opacity=".66" />
      <circle
        cx="300"
        cy="300"
        r="224"
        strokeWidth="3"
        strokeDasharray="198 35 64 420 197 31 120 360"
        strokeDashoffset="-568"
        filter="url(#blur)"
      />
      <circle
        cx="300"
        cy="300"
        r="224"
        strokeWidth="2.5"
        strokeDasharray="198 35 64 420 197 31 120 360"
        strokeDashoffset="-568"
      />
      <circle
        cx="300"
        cy="300"
        r="269"
        strokeWidth="2"
        strokeDasharray="43 83 190 280 170 240 12 40 115 450"
        className="spin back"
      />
      {[-163, -136, -63, -21, 9, 35, 158].map((a, i) => {
        const r = [269, 224, 269, 240, 224, 287, 240][i],
          x = 300 + r * Math.cos((a * Math.PI) / 180),
          y = 300 + r * Math.sin((a * Math.PI) / 180)
        return (
          <g
            key={a}
            transform={`translate(${x} ${y})`}
            stroke="none"
            fill={x > 300 ? 'var(--violet)' : 'var(--cyan)'}
          >
            <circle r="8" filter="url(#blur)" />
            <circle r="3.5" />
            <circle r="1.6" fill="white" />
          </g>
        )
      })}
      <path d="M18 294v12m-6-6h12 M582 294v12m-6-6h12 M300 6v12m-6-6h12" strokeWidth="1.4" />
    </svg>
  )
}

export function Portrait() {
  return (
    <div className="portrait">
      <Halo />
      <div className="subject">
        <svg
          viewBox="114 392 732 732"
          role="img"
          aria-label="Syed Shabahat Hussain wearing glasses and a blue polo shirt"
        >
          <defs>
            <clipPath id="silhouette">
              <path d={silhouette} />
            </clipPath>
            <linearGradient id="rim" x1="0" x2="1" y1=".1" y2=".5">
              <stop stopColor="#15d5ff" stopOpacity=".9" />
              <stop offset=".45" stopColor="#469bff" stopOpacity=".2" />
              <stop offset=".64" stopColor="#2546bd" stopOpacity=".08" />
              <stop offset="1" stopColor="#8848ff" stopOpacity=".9" />
            </linearGradient>
          </defs>
          <image href={profile.portrait} width="960" height="1280" clipPath="url(#silhouette)" />
          <path d={silhouette} fill="url(#rim)" style={{ mixBlendMode: 'color' }} opacity=".72" />
        </svg>
      </div>
    </div>
  )
}
