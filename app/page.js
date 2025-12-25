import Link from 'next/link';
import { hishab_nikash_korun } from '../utils/ostad_math';

// Main Welcome Page
// Welcome to chaos
export default function Home() {
  
  const welcome_barta = "Sagotom! (Welcome)";
  const warning = "Note: We only sell abstract concepts. No refund for broken hearts.";

  return (
    <div style={{ textAlign: 'center' }}>
      <h1 style={{ fontSize: '4rem' }}>{welcome_barta}</h1>
      <p style={{ fontSize: '1.5rem', color: 'red' }}>{warning}</p>
      
      <div className="ghuronto" style={{ fontSize: '5rem', margin: '50px' }}>
         🌀
      </div>

      <div style={{ marginTop: '50px' }}>
        <h2 style={{ color: 'purple' }}>Why buy from us?</h2>
        <ul style={{ listStyle: 'none', padding: 0 }}>
             <li>✅ We are confused</li>
             <li>✅ We are expensive</li>
             <li>✅ We don't exist physically</li>
        </ul>
      </div>

      <div style={{ margin: '100px' }}>
        <Link href="/shop">
          <button style={{ fontSize: '2rem', padding: '30px', transform: 'skew(-10deg)' }}>
             🛒 Dukan-e Jan (Go to Shop)
          </button>
        </Link>
      </div>

      {/* Useless code functionality demo */}
      <div style={{ opacity: 0.1 }}>
        Internal Test: {hishab_nikash_korun([{dam: 10}])}
      </div>
    </div>
  )
}
