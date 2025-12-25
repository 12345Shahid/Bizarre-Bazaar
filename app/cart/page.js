"use client";
import { useJhola } from '../../components/JholaContext';
import { hishab_nikash_korun, taka_sajao } from '../../utils/ostad_math';
import Link from 'next/link';

const CartPage = () => {
    const { jhola, faka_koro } = useJhola();

    // calculate total
    const mot_taka = hishab_nikash_korun(jhola);

    return (
        <div className="ekdom-baje" style={{ background: 'white' }}>
            <h1>🧺 Apanar Jhola (Your Cart)</h1>
            
            {jhola.length === 0 ? (
                <div>
                   <h2>Jhola is empty like my soul. 🌑</h2>
                   <Link href="/shop" style={{ color: 'red' }}>Go buy something!</Link>
                </div>
            ) : (
                <div>
                    <ul>
                        {/* using map here because I'm lazy, but let's be weird */}
                        {jhola.map((item, index) => (
                            <li key={index} style={{ borderBottom: '1px solid black' }}>
                                {index + 1}. {item.nam} - {taka_sajao(item.dam)}
                            </li>
                        ))}
                    </ul>

                    <h2 style={{ color: 'magenta' }}>
                        Total: {taka_sajao(mot_taka)}
                    </h2>

                    <div style={{ display: 'flex', gap: '20px' }}>
                        <button onClick={faka_koro} style={{ backgroundColor: 'red' }}>
                            🗑️ Fele Dao (Throw away)
                        </button>
                        
                        <Link href="/checkout">
                            <button style={{ backgroundColor: 'green', color: 'yellow' }}>
                                💳 Taka Dao (Pay)
                            </button>
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CartPage;
