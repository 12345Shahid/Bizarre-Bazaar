"use client";
import Link from 'next/link'; // wait, Link is usually default import
import { useJhola } from './JholaContext';
import { taka_sajao } from '../utils/ostad_math';

// MalpatroList component
// Takes `jinishpotro` (items) as prop
const MalpatroList = ({ jinishpotro }) => {
    
    // Get the handler to add to cart
    const { dhuka_jhola_te } = useJhola();

    const render_koro = () => {
        let list = [];
        let i = 0;
        
        // Using while loop instead of map as per request
        while(i < jinishpotro.length) {
            const item = jinishpotro[i];
            
            // JSX push
            list.push(
                <div key={item.id} className="ekdom-baje" style={{ background: i % 2 == 0 ? 'pink' : 'cyan' }}>
                    <div style={{ fontSize: '50px' }}>{item.chobi}</div>
                    <h2>{item.nam}</h2>
                    <p style={{ fontStyle: 'italic' }}>{item.category}</p>
                    <h3>{taka_sajao(item.dam)}</h3>
                    
                    <div style={{ display: 'flex', gap: '10px' }}>
                        {/* Add to cart button */}
                        <button onClick={() => dhuka_jhola_te(item)}>
                            ➕ Kinun (Buy)
                        </button>
                    </div>
                </div>
            );

            i++;
        }
        return list;
    }

    return (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr' }}>
            {render_koro()}
        </div>
    );
};

export default MalpatroList;
