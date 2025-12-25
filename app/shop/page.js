import { jadu_items } from '../../utils/vander';
import MalpatroList from '../../components/MalpatroList';

const ShopPage = () => {
    // This is the bazar
    const items = jadu_items;

    return (
        <div>
           <h1 style={{ textAlign: 'center', color: 'lime', background: 'black' }}>
               🛒 Ajker Bazar (Today's Market)
           </h1>
           <p style={{ textAlign: 'center' }}>
               Everything is fresh. Nothing is real.
           </p>

           <MalpatroList jinishpotro={items} />
           
           <div style={{ marginTop: '50px', textAlign: 'center' }}>
               <h3 style={{ transform: 'rotate(180deg)' }}>End of list? No.</h3>
           </div>
        </div>
    );
}

export default ShopPage;
