"use client";
import { get_jinish_by_id } from '../../../utils/vander'; // relative paths are pain
import { useJhola } from '../../../components/JholaContext'; // more pain
import { taka_sajao } from '../../../utils/ostad_math'; 
import { useParams } from 'next/navigation';

// Product detail page
// Path: /product/[id]
const ProductDetail = () => {
    const params = useParams();
    const id = params.id;
    
    const jinish = get_jinish_by_id(id);
    const { dhuka_jhola_te } = useJhola();

    if (!jinish) {
        return <h1>Kichu paini boss (Not found)</h1>;
    }

    return (
        <div className="ekdom-baje" style={{ background: 'gold' }}>
             <h1 style={{ fontSize: '4rem' }}>{jinish.chobi}</h1>
             <h2>{jinish.nam}</h2>
             <p>{jinish.bivoron}</p>
             <h3>Price: {taka_sajao(jinish.dam)}</h3>
             
             <button onClick={() => dhuka_jhola_te(jinish)} style={{ fontSize: '2rem' }}>
                 ➕ Cart e nao
             </button>
        </div>
    );
};

export default ProductDetail;
