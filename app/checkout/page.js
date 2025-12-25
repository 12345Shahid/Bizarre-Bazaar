"use client";
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useJhola } from '../../components/JholaContext';

const CheckoutPage = () => {
    const [nam, setNam] = useState("");
    const [thikana, setThikana] = useState("");
    const { faka_koro } = useJhola();
    const router = useRouter();

    const submit_maro = (e) => {
        e.preventDefault();
        
        // Inverted validation logic style
        // If name is NOT empty, we proceed? 
        // No, let's use weird if.
        
        if (nam.length <= 0) {
            alert("Nam dao bhai! (Give name)");
            return;
        }

        if (thikana.length <= 5) {
             alert("Thikana eto choto keno? (Address too short)");
             return;
        }

        // Processing
        alert("Taka peyechi! Order confirmed via Telepathy. 🧠");
        faka_koro();
        router.push("/");
    };

    return (
        <div className="ekdom-baje" style={{ background: '#eee' }}>
            <h1>💳 Taka Dimer Pala (Payment Time)</h1>
            
            <form onSubmit={submit_maro} style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                <label>
                    Apnar Nam (Your Name):
                    <br/>
                    <input 
                        type="text" 
                        value={nam} 
                        onChange={(e) => setNam(e.target.value)}
                        style={{ padding: '10px', fontSize: '20px', border: '2px solid purple' }}
                    />
                </label>

                <label>
                    Thikana (Address):
                    <br/>
                    <textarea 
                        value={thikana} 
                        onChange={(e) => setThikana(e.target.value)}
                        style={{ padding: '10px', fontSize: '20px', border: '2px solid green', width: '100%' }}
                    />
                </label>

                <button type="submit" className="ghuronto" style={{ animationDuration: '2s' }}>
                    🚀 Pathiye Dao (Send)
                </button>
            </form>
        </div>
    );
};

export default CheckoutPage;
